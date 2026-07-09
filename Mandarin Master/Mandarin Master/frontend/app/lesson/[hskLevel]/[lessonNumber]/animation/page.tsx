'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import { lessonDatabase } from '@/lib/lessonData';

type TextKey = 'text1' | 'text2' | 'text3' | 'text4';

type DialogueExchange = {
  speaker: 'A' | 'B';
  chinese: string;
  pinyin: string;
  english: string;
};

const TEXT_KEYS: TextKey[] = ['text1', 'text2', 'text3', 'text4'];

const getFallbackExchanges = (fallbackDialogue?: {
  chinese: string;
  pinyin: string;
  english: string;
}): DialogueExchange[] => {
  if (!fallbackDialogue) return [];
  const chLines = fallbackDialogue.chinese.split(/——/).map((s) => s.trim()).filter(Boolean);
  const pyLines = fallbackDialogue.pinyin.split(/——/).map((s) => s.trim()).filter(Boolean);
  const enLines = fallbackDialogue.english.split(/—/).map((s) => s.trim()).filter(Boolean);
  return chLines.map((ch, i) => ({
    speaker: (i % 2 === 0 ? 'A' : 'B') as 'A' | 'B',
    chinese: ch,
    pinyin: pyLines[i] ?? '',
    english: enLines[i] ?? '',
  }));
};

export default function AnimationPage() {
  const params = useParams();
  const hskLevel = params.hskLevel as string;
  const lessonNumber = params.lessonNumber as string;

  const lessonData =
    lessonDatabase[`${hskLevel}-${lessonNumber}`] ?? lessonDatabase[lessonNumber];

  const availableKeys = useMemo(() => {
    if (!lessonData) return [] as TextKey[];
    return TEXT_KEYS.filter((key) => !!(lessonData.texts?.[key] ?? lessonData.dialogues?.[key]));
  }, [lessonData]);

  const [activeKey, setActiveKey] = useState<TextKey>('text1');
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const exchangesRef = useRef<DialogueExchange[]>([]);
  const currentIndexRef = useRef(0);
  const isPlayingRef = useRef(false);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);
  const highlightTimerRef = useRef<number | null>(null);
  const highlightDelayRef = useRef<number | null>(null);
  const boundaryTriggeredRef = useRef(false);

  useEffect(() => {
    if (!lessonData) return;
    if (!availableKeys.includes(activeKey)) {
      setActiveKey(availableKeys[0] ?? 'text1');
    }
  }, [lessonData, availableKeys, activeKey]);

  const exchanges = useMemo(() => {
    if (!lessonData) return [];
    const textData = lessonData.texts?.[activeKey];
    const fallbackDialogue = lessonData.dialogues?.[activeKey];
    return textData?.exchanges ?? getFallbackExchanges(fallbackDialogue);
  }, [lessonData, activeKey]);

  useEffect(() => {
    exchangesRef.current = exchanges;
  }, [exchanges]);

  useEffect(() => {
    currentIndexRef.current = currentLineIndex;
  }, [currentLineIndex]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const clearHighlightTimers = useCallback(() => {
    if (highlightTimerRef.current !== null) {
      window.clearInterval(highlightTimerRef.current);
      highlightTimerRef.current = null;
    }
    if (highlightDelayRef.current !== null) {
      window.clearTimeout(highlightDelayRef.current);
      highlightDelayRef.current = null;
    }
    boundaryTriggeredRef.current = false;
  }, []);

  const stopPlayback = useCallback(() => {
    setIsPlaying(false);
    clearHighlightTimers();
    setHighlightIndex(-1);
    utterRef.current = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [clearHighlightTimers]);

  const startSpeakingAt = useCallback((index: number, isUserGesture = false) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const line = exchangesRef.current[index];
    if (!line) return;

    if (isUserGesture) {
      try {
        window.speechSynthesis.resume();
      } catch {
        // Ignore resume failures.
      }
    }

    clearHighlightTimers();
    setHighlightIndex(-1);
    boundaryTriggeredRef.current = false;
    window.speechSynthesis.cancel();

    const utter = new SpeechSynthesisUtterance(line.chinese);
    utter.lang = 'zh-CN';
    utter.rate = 0.85;
    utter.volume = 1;
    utter.onend = () => {
      clearHighlightTimers();
      if (!isPlayingRef.current) return;
      const nextIndex = index + 1;
      if (nextIndex < exchangesRef.current.length) {
        currentIndexRef.current = nextIndex;
        setCurrentLineIndex(nextIndex);
        startSpeakingAt(nextIndex);
      } else {
        setIsPlaying(false);
        setHighlightIndex(-1);
      }
    };
    utter.onerror = utter.onend;
    utter.onboundary = (event: SpeechSynthesisEvent) => {
      const totalChars = line.chinese.length;
      if (totalChars === 0) return;
      boundaryTriggeredRef.current = true;
      if (highlightTimerRef.current !== null) {
        window.clearInterval(highlightTimerRef.current);
        highlightTimerRef.current = null;
      }
      if (highlightDelayRef.current !== null) {
        window.clearTimeout(highlightDelayRef.current);
        highlightDelayRef.current = null;
      }
      const length = event.charLength && event.charLength > 0 ? event.charLength : 1;
      const nextIndex = Math.min(totalChars - 1, Math.max(0, event.charIndex + length - 1));
      setHighlightIndex(nextIndex);
    };

    const voices = window.speechSynthesis.getVoices();
    const voice =
      voices.find((v) => v.name.includes('Xiaoxiao')) ||
      voices.find((v) => v.name.includes('Xiaoyi')) ||
      voices.find((v) => v.lang === 'zh-CN') ||
      voices.find((v) => v.lang.startsWith('zh'));
    if (voice) {
      utter.voice = voice;
    }

    const totalChars = line.chinese.length;
    if (totalChars > 0) {
      const totalMs = Math.max(1500, totalChars * 280);
      const perCharMs = Math.max(120, Math.round(totalMs / totalChars));
      highlightDelayRef.current = window.setTimeout(() => {
        if (boundaryTriggeredRef.current) return;
        let charIndex = -1;
        highlightTimerRef.current = window.setInterval(() => {
          charIndex += 1;
          setHighlightIndex(Math.min(charIndex, totalChars - 1));
          if (charIndex >= totalChars - 1 && highlightTimerRef.current !== null) {
            window.clearInterval(highlightTimerRef.current);
            highlightTimerRef.current = null;
          }
        }, perCharMs);
      }, 200);
    }

    utterRef.current = utter;
    window.speechSynthesis.speak(utter);
  }, [clearHighlightTimers]);

  useEffect(() => {
    stopPlayback();
    setCurrentLineIndex(0);
    setHighlightIndex(-1);
  }, [activeKey, stopPlayback]);

  useEffect(() => {
    if (currentLineIndex >= exchanges.length) {
      setCurrentLineIndex(0);
    }
  }, [currentLineIndex, exchanges.length]);

  useEffect(() => {
    return () => {
      stopPlayback();
    };
  }, [stopPlayback]);

  const handlePlay = () => {
    if (exchangesRef.current.length === 0) return;
    const startIndex = Math.min(currentLineIndex, exchangesRef.current.length - 1);
    currentIndexRef.current = startIndex;
    setCurrentLineIndex(startIndex);
    setIsPlaying(true);
    startSpeakingAt(startIndex, true);
  };

  const activeLine = exchanges[currentLineIndex];
  const activeSpeaker = activeLine?.speaker ?? null;
  const isSpeakerAActive = isPlaying && activeSpeaker === 'A';
  const isSpeakerBActive = isPlaying && activeSpeaker === 'B';
  const subtitleChars = activeLine?.chinese ? activeLine.chinese.split('') : [];

  if (!lessonData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-800 mb-2">Lesson {lessonNumber} not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">HSK {hskLevel} / Lesson {lessonNumber}</p>
            <h1 className="text-2xl font-semibold text-gray-900">Animation</h1>
          </div>
          <button
            onClick={isPlaying ? stopPlayback : handlePlay}
            className={`px-6 py-2 rounded-md text-sm font-semibold transition ${isPlaying
              ? 'bg-gray-900 text-white hover:bg-gray-800'
              : 'bg-red-600 text-white hover:bg-red-700'
              }`}
          >
            {isPlaying ? 'Stop' : 'Play'}
          </button>
        </div>

        <div className="avatar-row">
          <div className={`avatar-card avatar-a ${isSpeakerAActive ? 'is-speaking' : ''}`}>
            <div className="avatar-photo">
              <img
                src="/images/avatars/female.svg"
                alt="Female speaker"
                className="avatar-img"
              />
              <span className="avatar-mouth" />
            </div>
            <span className="avatar-label">Speaker A</span>
          </div>
          <div className={`avatar-card avatar-b ${isSpeakerBActive ? 'is-speaking' : ''}`}>
            <div className="avatar-photo">
              <img
                src="/images/avatars/male.svg"
                alt="Male speaker"
                className="avatar-img"
              />
              <span className="avatar-mouth" />
            </div>
            <span className="avatar-label">Speaker B</span>
          </div>
        </div>

        <div className="min-h-[120px] rounded-2xl border border-gray-200 bg-gray-50 px-6 py-5 text-center flex flex-col justify-center">
          {activeLine ? (
            <>
              <p className="text-xl font-semibold text-gray-900 subtitle-line">
                {subtitleChars.map((char, index) => (
                  <span
                    key={`${char}-${index}`}
                    className={`subtitle-char ${index <= highlightIndex ? 'subtitle-char-active' : ''}`}
                  >
                    {char}
                  </span>
                ))}
              </p>
              {activeLine.pinyin && (
                <p className="text-sm italic text-gray-500 mt-1">{activeLine.pinyin}</p>
              )}
              {activeLine.english && (
                <p className="text-sm text-gray-500 mt-1">{activeLine.english}</p>
              )}
            </>
          ) : (
            <p className="text-sm text-gray-400">No dialogue available for this text.</p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {TEXT_KEYS.map((key, index) => {
            const isActive = activeKey === key;
            const isAvailable = availableKeys.includes(key);
            return (
              <button
                key={key}
                onClick={() => isAvailable && setActiveKey(key)}
                disabled={!isAvailable}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition ${isActive
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  } ${!isAvailable ? 'opacity-40 cursor-not-allowed hover:bg-gray-200' : ''}`}
              >
                Text {index + 1}
              </button>
            );
          })}
        </div>
      </div>
      <style jsx>{`
        .avatar-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .avatar-card {
          width: 160px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }

        .avatar-photo {
          width: 140px;
          height: 140px;
          border-radius: 999px;
          overflow: hidden;
          position: relative;
          border: 2px solid #e2e8f0;
          background: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
        }

        .avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .avatar-mouth {
          position: absolute;
          width: 24px;
          height: 6px;
          border-radius: 999px;
          background: rgba(15, 23, 42, 0.8);
          left: 50%;
          top: 62%;
          transform: translate(-50%, -50%);
          transform-origin: center;
          opacity: 0.25;
        }

        .avatar-label {
          font-size: 14px;
          font-weight: 600;
          color: #6b7280;
        }

        .avatar-a.is-speaking .avatar-photo {
          border-color: #f87171;
          box-shadow: 0 0 0 6px rgba(248, 113, 113, 0.15);
          transform: translateY(-4px);
        }

        .avatar-b.is-speaking .avatar-photo {
          border-color: #60a5fa;
          box-shadow: 0 0 0 6px rgba(96, 165, 250, 0.15);
          transform: translateY(-4px);
        }

        .avatar-a.is-speaking .avatar-mouth,
        .avatar-b.is-speaking .avatar-mouth {
          opacity: 0.85;
          animation: talk 0.18s ease-in-out infinite;
        }

        .subtitle-line {
          display: inline-flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 2px;
        }

        .subtitle-char {
          padding: 2px 4px;
          border-radius: 6px;
          transition: color 0.15s ease, background 0.15s ease, transform 0.15s ease;
        }

        .subtitle-char-active {
          color: #b91c1c;
          background: rgba(254, 226, 226, 0.7);
          transform: translateY(-1px);
        }

        @keyframes talk {
          0% {
            transform: scaleY(1);
          }
          50% {
            transform: scaleY(2.2);
          }
          100% {
            transform: scaleY(1);
          }
        }

      `}</style>
    </div>
  );
}
