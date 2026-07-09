'use client';

import { useState, useRef, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { lessonDatabase } from '@/lib/lessonData';
import { lessonsAPI, Lesson } from '@/lib/api';

// YouTube video ID mapping per HSK level and lesson
const VIDEO_ID_MAP: { [hskLevel: string]: { [lesson: string]: string } } = {
  '1': {
    '1': '7TJNPq-e1_Y',
    '2': 'vkdRhEH42AA',
    '3': 'pgPwhKk8TL8',
    '4': 'ByFtmj-9hP8',
    '5': 'R9m2eAZbklY',
    '6': '20MOG4CiPXI',
    '7': 'bEZN1ieFUtk',
    '8': 'M4nzvXlKRJE',
    '9': 'F-x0kae3XIA',
    '10': 'xiZs78xWkFs',
    '11': 'Dw5h-IY97_E',
    '12': 'dD2tzTFAtDM',
    '13': 'RwrT2wT5_qU',
    '14': 'lLTW5yXw2EA',
    '15': 'H1UTOsm3SqU',
  },
  '2': {
    '1': 'gNBqtZbCQ4U',
    '2': '1v_NLkf4tfQ',
    '3': 't_Y2sguryyY',
    '4': 'rrBg0JTwWEI',
    '5': 'sawppti3J8g',
    '6': 'orNsX1FEFsE',
    '7': 'xIC4NiSgD1s',
    '8': 'ddB8FWZZ1UQ',
    '9': '6WFxonBmTDM',
    '10': 'TDMkXCcPkFo',
    '11': 'h6CcfOIAXXM',
    '12': '4zfNh5sNll0',
    '13': 'hiAa3dmx3eM',
    '14': 'QN1IQPRM-Io',
    '15': 'FfNbmhZY6I4',
  },
  '3': {
    '1': 'TvaHCNBClTE',
    '2': 'TvaHCNBClTE',
    '3': 'wAPFlg74u8o',
    '4': 'BUb5R1YGkzE',
    '5': 'FCiC11iZRRg',
    '6': 'DS6L3VKz_us',
    '7': '0rZtasxGyVA',
    '8': 'F1ybptQWcWA',
    '9': 'aQfyufrq_4Q',
    '10': 'PaE5bRdUgvA',
    '11': '5gCaBHRyRZc',
    '12': 'nJ1CiR-nCb0',
    '13': 'lcMUZNYl2M8',
    '14': '97SHT7gdRIo',
    '15': '_-SeqvEi_uM',
    '16': '0WMJdJAAuCc',
    '17': 'lHcaBNjPtNU',
    '18': 'lpDZUvIgDHw',
  },
  '4': {
    '1': '8U5VPpIgS2U',
    '2': 'UZxUdwZ3zm8',
    '3': 'Cg-LGZTbmew',
    '4': 'dNzo4hBG4e8',
    '5': '7yqrL6zQjnE',
    '6': '1spHfwf-pZc',
    '7': 'xewY3Me010c',
    '8': 'sF48PqHwZAE',
    '9': 'xWDfjspB7dg',
    '10': 'tBOo6JV9LyI',
    '11': 'H_naIs-8qhk',
    '12': 'W-GSPHb7R1Q',
    '13': 'f3Ha5merLW0',
    '14': 'ZVAf--F2UyQ',
    '15': 'Sn-qTkqGL34',
    '16': 'xS2kv30LIYM',
    '17': 'pvwrGqTYpNA',
    '18': 'CwnfCxcSYng',
    '19': 'Uu4XDWuFAHQ',
    '20': 'hFRjfS1Zdpg',
  },
};

export default function LessonPage({
  params,
}: {
  params: { hskLevel: string; lessonNumber: string };
}) {
  const [activeTab, setActiveTab] = useState<'text' | 'vocabulary' | 'grammar' | 'quiz' | 'writing' | 'speaking'>('text');
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiMessages, setAiMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: '你好! I\'m your AI tutor for this lesson. Ask me anything about the vocabulary, grammar, dialogues, or anything Chinese!' }
  ]);
  const [aiLoading, setAiLoading] = useState(false);
  const [showAiChat, setShowAiChat] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentStroke, setCurrentStroke] = useState(0);
  const [currentTextNumber, setCurrentTextNumber] = useState(1);
  const [selectedChar, setSelectedChar] = useState<string>('');
  const [quizLive, setQuizLive] = useState<{ active: boolean; currentStroke: number; totalStrokes: number; mistakesOnCurrent: number; totalMistakes: number } | null>(null);
  const [quizResult, setQuizResult] = useState<{ totalStrokes: number; totalMistakes: number; accuracy: number; grade: string; gradeColor: string } | null>(null);
  const [charReady, setCharReady] = useState(false);
  const hanziContainerRef = useRef<HTMLDivElement>(null);
  const hanziWriterRef = useRef<any>(null);
  const isQuizRef = useRef(false);

  // Fetch lesson from API for vocabulary
  const { data: apiLesson } = useQuery<Lesson>({
    queryKey: ['lesson', params.hskLevel, params.lessonNumber],
    queryFn: () => lessonsAPI.getLesson(parseInt(params.hskLevel), parseInt(params.lessonNumber)),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

  // --- Data derivations (must be before hooks that depend on them) ---
  // Look up by "hskLevel-lessonNumber" first (HSK-2+), fall back to lessonNumber only (HSK-1)
  const lessonData = lessonDatabase[`${params.hskLevel}-${params.lessonNumber}`]
    ?? lessonDatabase[params.lessonNumber];

  const apiWords = apiLesson
    ? Array.from(
      new Map(
        apiLesson.lines.flatMap(line => line.words).map(w => [w.word, w])
      ).values()
    ).map(w => ({ word: w.word, pinyin: w.pinyin, meaning: w.meaning }))
    : [];
  const displayVocab = apiWords.length > 0 ? apiWords : (lessonData?.vocabulary ?? []);

  // hanzi-writer: initialise whenever selectedChar or writing tab is active
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (activeTab !== 'writing' || !selectedChar || !hanziContainerRef.current) return;
    let cancelled = false;
    if (hanziWriterRef.current) {
      try { hanziWriterRef.current.cancelQuiz(); } catch { }
      hanziWriterRef.current = null;
    }
    const el = hanziContainerRef.current;
    el.innerHTML = '';
    isQuizRef.current = false;
    setQuizLive(null);
    setQuizResult(null);
    setCharReady(false);
    import('hanzi-writer').then((mod) => {
      if (cancelled || !el) return;
      const HanziWriter: any = (mod as any).default ?? mod;
      const instance = HanziWriter.create(el, selectedChar, {
        width: 280,
        height: 280,
        padding: 10,
        showOutline: true,
        showCharacter: false,
        strokeColor: '#cc0000',
        outlineColor: '#d1d5db',
        drawingColor: '#111827',
        strokeAnimationSpeed: 1,
        delayBetweenStrokes: 200,
        // HanziWriter v3 — served via API route (bypasses Windows filename encoding)
        charDataLoader: (char: string) =>
          fetch(`/api/hanzi/${encodeURIComponent(char)}`)
            .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status} for ${char}`); return r.json(); })
            .catch(err => {
              console.error('[HanziWriter] data load failed:', err);
              if (!cancelled && el)
                el.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;width:280px;height:280px;color:#aaa;font-size:13px;text-align:center;padding:16px">No stroke data for “${char}”</div>`;
              throw err;
            }),
      });
      hanziWriterRef.current = instance;
      if (!cancelled) {
        // animateCharacter() queues internally until char data Promise resolves
        instance.animateCharacter();
        setCharReady(true);
      }
    });
    return () => {
      cancelled = true;
      if (hanziWriterRef.current) {
        try { hanziWriterRef.current.cancelQuiz(); } catch { }
        hanziWriterRef.current = null;
      }
      if (el) el.innerHTML = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedChar, activeTab]);

  // Initialise selectedChar from first vocabulary word
  useEffect(() => {
    if (displayVocab.length > 0 && !selectedChar) {
      setSelectedChar(displayVocab[0].word.charAt(0));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayVocab.length]);

  // Get the video ID for the current lesson
  const getVideoUrl = () => {
    const levelMap = VIDEO_ID_MAP[params.hskLevel];
    const videoId = levelMap?.[params.lessonNumber];
    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;
    }
    return `https://www.youtube.com/embed/videoseries?list=PL56A7SY35-_Z522np4K6-ruB6Xx3ykr8H&index=${params.lessonNumber}&rel=0&modestbranding=1`;
  };

  // Send message to DeepSeek via backend
  const handleAiSend = async () => {
    if (!aiQuestion.trim() || aiLoading) return;
    const userMsg = aiQuestion.trim();
    setAiQuestion('');
    setAiMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setAiLoading(true);
    try {
      // Build lesson context to include in the query
      const lessonCtx = lessonData
        ? `Current lesson: HSK ${params.hskLevel}, Lesson ${params.lessonNumber} — "${lessonData.chapter_name.chinese}" (${lessonData.chapter_name.english}). Tab: ${activeTab}.`
        : `HSK ${params.hskLevel} Lesson ${params.lessonNumber}.`;
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
      const res = await fetch(`${apiBase}/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: `${lessonCtx}\n\nStudent question: ${userMsg}` }),
      });
      const data = await res.json();
      setAiMessages(prev => [...prev, { role: 'assistant', content: data.response || 'Sorry, no response received.' }]);
    } catch {
      setAiMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I couldn\'t reach the AI service. Please try again.' }]);
    } finally {
      setAiLoading(false);
    }
  };

  // Best-available Chinese voice pronunciation
  const speakChinese = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'zh-CN';
    utter.rate = 0.85;
    utter.pitch = 1;
    const go = () => {
      const voices = window.speechSynthesis.getVoices();
      const voice =
        voices.find(v => v.name.includes('Xiaoxiao')) ||
        voices.find(v => v.name.includes('Xiaoyi')) ||
        voices.find(v => v.lang === 'zh-CN') ||
        voices.find(v => v.lang.startsWith('zh'));
      if (voice) utter.voice = voice;
      window.speechSynthesis.speak(utter);
    };
    if (window.speechSynthesis.getVoices().length > 0) go();
    else window.speechSynthesis.onvoiceschanged = go;
  };
  // keep playSound as alias so existing call sites still work
  const playSound = speakChinese;

  // Split text into individual sentences
  const splitIntoLines = (text: string) => {
    return text.split(/[。！？，、]/).filter(line => line.trim().length > 0);
  };

  // Writing quiz helpers
  const calcGrade = (accuracy: number): { grade: string; gradeColor: string } => {
    if (accuracy >= 95) return { grade: 'S', gradeColor: '#7c3aed' };
    if (accuracy >= 80) return { grade: 'A', gradeColor: '#16a34a' };
    if (accuracy >= 60) return { grade: 'B', gradeColor: '#2563eb' };
    return { grade: 'C', gradeColor: '#dc2626' };
  };

  const startQuiz = () => {
    if (!hanziWriterRef.current) return;
    setQuizResult(null);
    isQuizRef.current = true;
    const totalStrokes: number = hanziWriterRef.current._character?.strokes?.length ?? 0;
    setQuizLive({ active: true, currentStroke: 1, totalStrokes, mistakesOnCurrent: 0, totalMistakes: 0 });
    hanziWriterRef.current.quiz({
      onCorrectStroke: (strokeData: any) => {
        setQuizLive(prev => prev ? { ...prev, currentStroke: strokeData.strokeNum + 2, mistakesOnCurrent: 0, totalMistakes: strokeData.totalMistakes } : null);
      },
      onMistake: (strokeData: any) => {
        setQuizLive(prev => prev ? { ...prev, mistakesOnCurrent: strokeData.mistakesOnStroke, totalMistakes: strokeData.totalMistakes } : null);
      },
      onComplete: (summary: any) => {
        isQuizRef.current = false;
        const total: number = summary?.totalMistakes ?? 0;
        const strokes: number = hanziWriterRef.current?._character?.strokes?.length ?? 1;
        const accuracy = Math.max(0, Math.round(100 - (total / strokes) * 25));
        const { grade, gradeColor } = calcGrade(accuracy);
        setQuizLive(null);
        setQuizResult({ totalStrokes: strokes, totalMistakes: total, accuracy, grade, gradeColor });
      },
    });
  };

  if (!lessonData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-800 mb-2">Lesson {params.lessonNumber} not found</p>
          <Link href={`/hsk/${params.hskLevel}`} className="text-red-600 hover:underline">
            Go back to HSK-{params.hskLevel}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Large Red Banner with Chapter Details */}
      <div className="w-full bg-red-600 py-8 px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-center">
          {/* Previous lesson */}
          <div className="flex-1 flex justify-start">
            {parseInt(params.lessonNumber) > 1 && (
              <Link
                href={`/lesson/${params.hskLevel}/${parseInt(params.lessonNumber) - 1}`}
                className="bg-white px-6 py-2 rounded text-black text-[15px] font-medium hover:bg-gray-100 flex items-center gap-1"
              >
                &lt; prev lesson
              </Link>
            )}
          </div>

          {/* Chapter Name in the Middle with Lesson Number */}
          <div className="flex items-center gap-4">
            <span className="text-white text-[80px] font-bold leading-none">{params.lessonNumber}</span>
            <div className="text-left">
              <p className="text-white text-[20px] font-bold leading-tight font-chinese">{lessonData.chapter_name.chinese}</p>
              <p className="text-white text-[15px] font-bold leading-tight mt-1">{lessonData.chapter_name.pinyin}</p>
              <p className="text-white text-[13px] leading-tight mt-1">{lessonData.chapter_name.english}</p>
            </div>
          </div>

          <div className="flex-1 flex justify-end">
            <Link
              href={`/lesson/${params.hskLevel}/${parseInt(params.lessonNumber) + 1}`}
              className="bg-white px-6 py-2 rounded text-black text-[15px] font-medium hover:bg-gray-100"
            >
              next lesson &gt;
            </Link>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="w-full bg-white py-4 px-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('text')}
              className={`px-6 py-2 text-[16px] font-medium rounded-t transition-colors ${activeTab === 'text' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              📖 Text
            </button>
            <Link
              href={`/lesson/${params.hskLevel}/${params.lessonNumber}/vocabulary`}
              className="px-6 py-2 text-[16px] font-medium rounded-t transition-colors bg-gray-200 text-gray-700 hover:bg-gray-300"
            >
              📚 Vocabulary
            </Link>
            <Link
              href={`/lesson/${params.hskLevel}/${params.lessonNumber}/grammar`}
              className="px-6 py-2 text-[16px] font-medium rounded-t transition-colors bg-gray-200 text-gray-700 hover:bg-gray-300"
            >
              📝 Grammar
            </Link>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`px-6 py-2 text-[16px] font-medium rounded-t transition-colors ${activeTab === 'quiz' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              ✅ Quiz
            </button>
            <Link
              href={`/lesson/${params.hskLevel}/${params.lessonNumber}/writing`}
              className="px-6 py-2 text-[16px] font-medium rounded-t transition-colors bg-gray-200 text-gray-700 hover:bg-gray-300"
            >
              ✍️ Writing
            </Link>
            <button
              onClick={() => setActiveTab('speaking')}
              className={`px-6 py-2 text-[16px] font-medium rounded-t transition-colors ${activeTab === 'speaking' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              🗣️ Speaking
            </button>
            <Link
              href={`/lesson/${params.hskLevel}/${params.lessonNumber}/animation`}
              className="px-6 py-2 text-[16px] font-medium rounded-t transition-colors bg-gray-200 text-gray-700 hover:bg-gray-300"
            >
              Animation
            </Link>
            <button
              onClick={() => setShowAiChat(prev => !prev)}
              className={`ml-auto px-6 py-2 text-[16px] font-medium rounded-t transition-colors ${showAiChat ? 'bg-red-600 text-white' : 'bg-amber-400 text-gray-900 hover:bg-amber-500'}`}
            >
              🤖 Ask AI
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div>
          {/* Main Content */}
          <div className="border border-red-600 rounded-[11px]">
            {activeTab === 'text' && (
              <div className="p-6">
                {/* YouTube Video Section */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold">📺 Lesson Video</h2>
                    <button
                      onClick={() => {
                        const iframe = document.querySelector('iframe');
                        if (iframe) {
                          iframe.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }
                      }}
                      className="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700 transition"
                    >
                      🎬 Watch Video
                    </button>
                  </div>
                  <div className="bg-black rounded-lg overflow-hidden shadow-2xl">
                    <div className="relative w-full" style={{ paddingBottom: '56.25%' /* 16:9 aspect ratio */ }}>
                      <iframe
                        className="absolute top-0 left-0 w-full h-full"
                        src={getVideoUrl()}
                        title="HSK Chinese Lesson Video"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-3 text-center">
                    📝 Watch the video lesson before reading the dialogues below
                  </p>
                </div>

                <div className="mb-4">
                  {/* ── Text tab buttons + inline dialogue ── */}
                  {(() => {
                    const hasContent = (n: number) => {
                      const key = `text${n}` as 'text1' | 'text2' | 'text3' | 'text4';
                      const exchanges = lessonData.texts?.[key]?.exchanges;
                      if (exchanges && exchanges.length > 0) return true;
                      return !!(lessonData.dialogues[key]?.chinese?.trim());
                    };
                    const availableTexts = [1, 2, 3, 4].filter(hasContent);

                    if (availableTexts.length === 0) return (
                      <div className="text-center py-16 text-gray-400">
                        <p className="text-5xl mb-3">🚧</p>
                        <p className="text-xl font-semibold text-gray-500">Content Coming Soon</p>
                        <p className="text-sm mt-2">Dialogue content for this lesson is being prepared.</p>
                      </div>
                    );

                    const activeN = availableTexts.includes(currentTextNumber) ? currentTextNumber : availableTexts[0];
                    const textKey = `text${activeN}` as 'text1' | 'text2' | 'text3' | 'text4';
                    const tData = lessonData.texts?.[textKey];
                    let exArr: { speaker: 'A' | 'B'; chinese: string; pinyin: string; english: string }[] = [];
                    if (tData?.exchanges && tData.exchanges.length > 0) {
                      exArr = tData.exchanges;
                    } else {
                      const d = lessonData.dialogues[textKey];
                      if (d?.chinese) {
                        const chs = d.chinese.split(/——/).map((s: string) => s.trim()).filter(Boolean);
                        const pys = d.pinyin.split(/——/).map((s: string) => s.trim()).filter(Boolean);
                        const ens = d.english.split(/—/).map((s: string) => s.trim()).filter(Boolean);
                        exArr = chs.map((ch: string, i: number) => ({
                          speaker: (i % 2 === 0 ? 'A' : 'B') as 'A' | 'B',
                          chinese: ch,
                          pinyin: pys[i] ?? '',
                          english: ens[i] ?? '',
                        }));
                      }
                    }

                    return (
                      <>
                        <div className="flex items-center justify-between mb-4">
                          <h2 className="text-2xl font-bold">Text Dialogues</h2>
                          <div className="flex gap-2">
                            {availableTexts.map((n) => (
                              <button
                                key={n}
                                onClick={() => setCurrentTextNumber(n)}
                                className={`px-4 py-2 rounded font-medium transition ${activeN === n ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                              >
                                Text {n}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-xl border border-gray-200 overflow-hidden">
                          {/* Location bar */}
                          {tData?.location && (
                            <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 border-b border-gray-200">
                              <span className="text-red-500 text-sm">📍</span>
                              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide" style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}>
                                {tData.location}
                              </span>
                            </div>
                          )}
                          {/* Script lines */}
                          <div className="divide-y divide-gray-100">
                            {exArr.map((ex, i) => (
                              <div key={i} className={`flex items-stretch gap-0 ${ex.speaker === 'A' ? 'bg-red-50' : 'bg-white'}`}>
                                {/* Speaker badge */}
                                <div className={`w-10 flex-shrink-0 flex items-center justify-center text-[13px] font-black border-r ${ex.speaker === 'A' ? 'bg-red-600 text-white border-red-700' : 'bg-gray-100 text-gray-500 border-gray-200'}`}
                                  style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}>
                                  {ex.speaker}
                                </div>
                                {/* Content */}
                                <div className="flex-1 px-4 py-3">
                                  <p style={{ fontFamily: '"SimSun", "宋体", serif' }}
                                    className="text-[22px] font-semibold leading-snug text-gray-900 mb-1">
                                    {ex.chinese.split('').map((char, ci) => (
                                      <span key={ci} onClick={() => playSound(char)}
                                        className="cursor-pointer hover:text-red-600 inline-block transition-colors">{char}</span>
                                    ))}
                                  </p>
                                  {ex.pinyin && (
                                    <p style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                                      className="text-[14px] italic text-blue-500 mb-0.5">
                                      {ex.pinyin}
                                    </p>
                                  )}
                                  {ex.english && (
                                    <p style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                                      className="text-[13px] text-gray-500">
                                      {ex.english}
                                    </p>
                                  )}
                                </div>
                                {/* Play button */}
                                <div className="flex items-center pr-4">
                                  <button onClick={() => playSound(ex.chinese)}
                                    className="text-[11px] px-2.5 py-1 rounded-full border border-gray-300 text-gray-400 hover:bg-red-50 hover:border-red-300 hover:text-red-500 transition"
                                    style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}>
                                    🔊
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            )}

            {activeTab === 'vocabulary' && (
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-4">📚 Vocabulary List</h2>

                {/* Vocabulary Quick Reference */}
                <div className="mb-6 bg-gradient-to-r from-indigo-50 to-blue-50 p-5 rounded-lg border-2 border-indigo-200">
                  <h3 className="text-lg font-bold text-indigo-900 mb-3">✨ Chapter Vocabulary ({displayVocab.length} words){apiWords.length > 0 && <span className="ml-2 text-xs font-normal text-indigo-500">(from database)</span>}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {displayVocab.map((vocab, idx) => (
                      <div
                        key={idx}
                        onClick={() => playSound(vocab.word)}
                        className="bg-white p-3 rounded-lg border border-indigo-200 hover:border-indigo-400 cursor-pointer hover:shadow-lg transition group"
                        title="Click to hear pronunciation"
                      >
                        <div className="text-2xl font-bold text-gray-800 mb-1 group-hover:text-red-600 transition">
                          {vocab.word}
                        </div>
                        <div className="text-xs text-gray-600 mb-1">{vocab.pinyin}</div>
                        <div className="text-xs text-gray-500">{vocab.meaning}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-4 bg-blue-50 p-3 rounded border border-blue-200">
                  <p className="text-sm text-gray-700">
                    <strong>Total words:</strong> {displayVocab.length} • Click any word to hear pronunciation
                  </p>
                </div>
                <div className="space-y-4">
                  {displayVocab.map((vocab, idx) => (
                    <div key={idx} className="bg-gradient-to-r from-gray-50 to-white p-5 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div
                              onClick={() => playSound(vocab.word)}
                              className="text-4xl font-bold text-gray-800 cursor-pointer hover:text-red-600 transition"
                              title="Click to hear pronunciation"
                            >
                              {vocab.word}
                            </div>
                            <button
                              onClick={() => playSound(vocab.word)}
                              className="bg-red-600 text-white px-3 py-1 rounded text-xs font-medium hover:bg-red-700"
                            >
                              🔊
                            </button>
                          </div>
                          <p className="text-base text-gray-600 mb-1">
                            <span className="font-semibold">Pinyin:</span> {vocab.pinyin}
                          </p>
                          <p className="text-base text-gray-700 mb-3">
                            <span className="font-semibold">Meaning:</span> {vocab.meaning}
                          </p>
                        </div>
                        <div className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-bold">
                          #{idx + 1}
                        </div>
                      </div>

                      {/* Example sentence */}
                      <div className="bg-yellow-50 p-3 rounded border border-yellow-200 mb-2">
                        <p className="text-xs font-bold text-yellow-800 mb-1">Example sentence:</p>
                        <p className="text-sm text-gray-700">{vocab.word === "你好" ? "你好！你好吗？" : `${vocab.word}很重要。`}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {vocab.word === "你好" ? "Nǐ hǎo! Nǐ hǎo ma?" : `${vocab.pinyin} hěn zhòngyào.`}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button className="bg-green-600 text-white px-4 py-1.5 rounded text-xs font-medium hover:bg-green-700 flex items-center gap-1">
                          ➕ Add to Study List
                        </button>
                        <button className="bg-purple-600 text-white px-4 py-1.5 rounded text-xs font-medium hover:bg-purple-700 flex items-center gap-1">
                          ✍️ Practice Writing
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded border border-blue-200">
                  <p className="text-sm font-bold text-gray-700 mb-2">💡 Study Tips:</p>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Review these words daily for best retention</li>
                    <li>• Practice pronunciation by clicking on each character</li>
                    <li>• Try to create your own sentences using these words</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'grammar' && (
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-4">📝 Grammar Points</h2>

                {/* Main Grammar Explanation */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border-2 border-blue-300 mb-6">
                  <h3 className="text-lg font-bold text-blue-900 mb-3">📖 Main Grammar Point</h3>
                  <p className="text-lg leading-relaxed text-gray-800">{lessonData.grammar}</p>
                </div>

                {/* Key Patterns */}
                <div className="mb-6 bg-purple-50 p-5 rounded-lg border border-purple-200">
                  <h3 className="text-base font-bold text-purple-900 mb-3">🔑 Key Sentence Patterns</h3>
                  <div className="space-y-2">
                    <div className="bg-white p-3 rounded">
                      <p className="text-sm font-bold text-gray-700">Pattern 1: {lessonData.vocabulary[0]?.word} + verb</p>
                      <p className="text-xs text-gray-600 mt-1">Example: {lessonData.vocabulary[0]?.word}很好</p>
                    </div>
                    <div className="bg-white p-3 rounded">
                      <p className="text-sm font-bold text-gray-700">Pattern 2: Question with 吗</p>
                      <p className="text-xs text-gray-600 mt-1">Example: {lessonData.vocabulary[0]?.word}吗？</p>
                    </div>
                  </div>
                </div>

                {/* Usage Tips */}
                <div className="mb-6 bg-green-50 p-5 rounded-lg border border-green-200">
                  <h3 className="text-base font-bold text-green-900 mb-3">💡 Usage Tips</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">•</span>
                      <span>Pay attention to word order in Chinese sentences</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">•</span>
                      <span>Tone marks are crucial for correct pronunciation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">•</span>
                      <span>Practice with native speakers when possible</span>
                    </li>
                  </ul>
                </div>

                {/* Practice Exercises */}
                <div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800">✏️ Practice Exercises</h3>
                  <div className="space-y-3">
                    {lessonData.exercises.map((ex, idx) => (
                      <div key={idx} className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border border-yellow-300">
                        <div className="flex items-start gap-3">
                          <div className="bg-yellow-500 text-white w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                            {idx + 1}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-800">{ex}</p>
                            <button className="mt-2 bg-orange-600 text-white px-3 py-1 rounded text-xs font-medium hover:bg-orange-700">
                              Show Answer
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Common Mistakes */}
                <div className="mt-6 bg-red-50 p-4 rounded-lg border border-red-200">
                  <h3 className="text-sm font-bold text-red-900 mb-2">⚠️ Common Mistakes to Avoid:</h3>
                  <ul className="text-xs text-gray-700 space-y-1">
                    <li>• Don't forget tones - they change the meaning completely</li>
                    <li>• Word order differs from English - subject comes first</li>
                    <li>• Practice listening and speaking together for best results</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'quiz' && (
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-4">✅ Interactive Quiz</h2>

                {/* Quiz Header */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border-2 border-green-300 text-center mb-6">
                  <h3 className="text-xl font-bold text-green-900 mb-2">Test Your Knowledge</h3>
                  <div className="flex justify-center gap-6 text-sm text-gray-700 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">📝</span>
                      <span><strong>10</strong> questions</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">⏱️</span>
                      <span><strong>10</strong> minutes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">🎯</span>
                      <span>Pass: <strong>70%</strong></span>
                    </div>
                  </div>
                  <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-green-700 transition shadow-lg">
                    🚀 Start Quiz Now
                  </button>
                </div>

                {/* Sample Questions Preview */}
                <div className="mb-6">
                  <h3 className="text-lg font-bold mb-3 text-gray-800">📋 Sample Questions:</h3>
                  <div className="space-y-4">
                    {/* Question 1 */}
                    <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                          1
                        </div>
                        <p className="text-base font-semibold text-gray-800">
                          What does "{lessonData.vocabulary[0]?.word}" mean in English?
                        </p>
                      </div>
                      <div className="ml-11 space-y-2">
                        <label className="flex items-center gap-3 p-3 bg-gray-50 rounded cursor-pointer hover:bg-blue-50 transition">
                          <input type="radio" name="q1" className="w-4 h-4" />
                          <span className="text-sm">{lessonData.vocabulary[0]?.meaning}</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 bg-gray-50 rounded cursor-pointer hover:bg-blue-50 transition">
                          <input type="radio" name="q1" className="w-4 h-4" />
                          <span className="text-sm">Goodbye</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 bg-gray-50 rounded cursor-pointer hover:bg-blue-50 transition">
                          <input type="radio" name="q1" className="w-4 h-4" />
                          <span className="text-sm">Thank you</span>
                        </label>
                      </div>
                    </div>

                    {/* Question 2 */}
                    <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="bg-purple-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                          2
                        </div>
                        <p className="text-base font-semibold text-gray-800">
                          How do you pronounce "{lessonData.vocabulary[1]?.word}"?
                        </p>
                      </div>
                      <div className="ml-11 space-y-2">
                        <label className="flex items-center gap-3 p-3 bg-gray-50 rounded cursor-pointer hover:bg-purple-50 transition">
                          <input type="radio" name="q2" className="w-4 h-4" />
                          <span className="text-sm">{lessonData.vocabulary[1]?.pinyin}</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 bg-gray-50 rounded cursor-pointer hover:bg-purple-50 transition">
                          <input type="radio" name="q2" className="w-4 h-4" />
                          <span className="text-sm">nǐ hǎo ma</span>
                        </label>
                      </div>
                    </div>

                    {/* Question 3 - Fill in the blank */}
                    <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="bg-orange-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                          3
                        </div>
                        <p className="text-base font-semibold text-gray-800">
                          Fill in the blank: "_____ hǎo!" (Hello!)
                        </p>
                      </div>
                      <div className="ml-11">
                        <input
                          type="text"
                          placeholder="Type your answer..."
                          className="w-full px-4 py-2 border-2 border-gray-300 rounded focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quiz Topics */}
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-4">
                  <p className="text-sm font-bold text-blue-900 mb-2">📚 Quiz Topics:</p>
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-700">
                    <div className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>Vocabulary recognition</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>Sentence translation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>Grammar application</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>Pronunciation (pinyin)</span>
                    </div>
                  </div>
                </div>

                {/* Tips */}
                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                  <p className="text-sm font-bold text-yellow-900 mb-2">💡 Quiz Tips:</p>
                  <ul className="text-xs text-gray-700 space-y-1">
                    <li>• Review all vocabulary and dialogues before starting</li>
                    <li>• You can retake the quiz as many times as you want</li>
                    <li>• Your highest score will be recorded</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'writing' && (
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-1">✍️ Character Writing Practice</h2>
                <p className="text-sm text-gray-500 mb-4">
                  Click a character to load &amp; auto-animate its strokes, then press <em>Quiz — Draw It!</em> to practise.
                </p>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                  {/* LEFT — canvas + controls */}
                  <div>
                    {/* Current char info */}
                    {selectedChar && (
                      <div className="flex items-center gap-4 mb-4 bg-white border border-gray-200 rounded-xl p-3 shadow-sm">
                        <span className="text-5xl font-bold text-gray-800 leading-none" style={{ fontFamily: '"SimSun", "宋体", serif' }}>{selectedChar}</span>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-800">{displayVocab.find(v => v.word.includes(selectedChar))?.meaning ?? ''}</p>
                          <p className="text-xs text-blue-600">{displayVocab.find(v => v.word.includes(selectedChar))?.pinyin ?? ''}</p>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <button onClick={() => speakChinese(selectedChar)} className="w-9 h-9 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-full flex items-center justify-center text-base transition" title="Pronounce">🔊</button>
                          <span className="text-[10px] text-gray-400">Speak</span>
                        </div>
                      </div>
                    )}

                    {/* Canvas */}
                    <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 mb-3 shadow-sm flex flex-col items-center gap-3">
                      <div style={{ position: 'relative', width: 280, height: 280 }}>
                        <svg style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none', zIndex: 0 }} width={280} height={280}>
                          <line x1="140" y1="0" x2="140" y2="280" stroke="#e5e7eb" strokeWidth="1" strokeDasharray="4,4" />
                          <line x1="0" y1="140" x2="280" y2="140" stroke="#e5e7eb" strokeWidth="1" strokeDasharray="4,4" />
                          <rect x="1" y="1" width="278" height="278" rx="4" fill="none" stroke="#d1d5db" strokeWidth="1.5" />
                        </svg>
                        <div ref={hanziContainerRef} style={{ position: 'absolute', top: 0, left: 0, width: 280, height: 280, zIndex: 1 }} />
                      </div>

                      {/* Live quiz progress bar */}
                      {quizLive?.active && (
                        <div className="w-full px-2">
                          <div className="flex justify-between text-xs text-gray-500 mb-1">
                            <span>Stroke {Math.min(quizLive.currentStroke, quizLive.totalStrokes)} / {quizLive.totalStrokes}</span>
                            <span className={quizLive.totalMistakes > 0 ? 'text-red-500 font-semibold' : 'text-green-600 font-semibold'}>
                              {quizLive.totalMistakes === 0 ? '✅ Perfect so far!' : `❌ ${quizLive.totalMistakes} mistake${quizLive.totalMistakes !== 1 ? 's' : ''}`}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div
                              className="bg-red-500 h-2.5 rounded-full transition-all duration-300"
                              style={{ width: `${Math.min(100, ((quizLive.currentStroke - 1) / Math.max(quizLive.totalStrokes, 1)) * 100)}%` }}
                            />
                          </div>
                          {quizLive.mistakesOnCurrent > 0 && (
                            <p className="text-xs text-orange-500 mt-1 text-center">
                              ⚠️ {quizLive.mistakesOnCurrent} miss{quizLive.mistakesOnCurrent > 1 ? 'es' : ''} on this stroke — keep trying!
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Quiz Result Card */}
                    {quizResult && (
                      <div className="mb-3 rounded-2xl border-2 overflow-hidden shadow-md" style={{ borderColor: quizResult.gradeColor }}>
                        <div className="px-4 py-2.5 text-white font-bold text-sm flex items-center justify-between" style={{ backgroundColor: quizResult.gradeColor }}>
                          <span>🎉 Quiz Complete!</span>
                          <span className="text-2xl font-black">Grade: {quizResult.grade}</span>
                        </div>
                        <div className="bg-white px-4 py-3 flex items-center gap-5">
                          <svg width="72" height="72" viewBox="0 0 80 80" className="flex-shrink-0">
                            <circle cx="40" cy="40" r="34" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                            <circle cx="40" cy="40" r="34" fill="none" stroke={quizResult.gradeColor} strokeWidth="8" strokeLinecap="round"
                              strokeDasharray={`${2 * Math.PI * 34}`}
                              strokeDashoffset={`${2 * Math.PI * 34 * (1 - quizResult.accuracy / 100)}`}
                              transform="rotate(-90 40 40)" style={{ transition: 'stroke-dashoffset 0.8s ease' }} />
                            <text x="40" y="45" textAnchor="middle" fontSize="15" fontWeight="bold" fill={quizResult.gradeColor}>{quizResult.accuracy}%</text>
                          </svg>
                          <div className="flex-1 space-y-1">
                            <p className="text-sm text-gray-600"><strong>{quizResult.totalStrokes}</strong> strokes completed</p>
                            <p className="text-sm text-gray-600">
                              <strong className={quizResult.totalMistakes > 0 ? 'text-red-500' : 'text-green-600'}>{quizResult.totalMistakes}</strong> mistake{quizResult.totalMistakes !== 1 ? 's' : ''}
                            </p>
                            <p className="text-xs text-gray-400">
                              {quizResult.accuracy === 100 && '🏆 Flawless! Perfect stroke order!'}
                              {quizResult.accuracy >= 80 && quizResult.accuracy < 100 && '👍 Great job! Almost perfect.'}
                              {quizResult.accuracy >= 60 && quizResult.accuracy < 80 && '📖 Good — keep practising!'}
                              {quizResult.accuracy < 60 && '💪 Keep going — practice makes perfect!'}
                            </p>
                          </div>
                        </div>
                        <div className="bg-gray-50 px-4 py-2.5 flex gap-2">
                          <button onClick={startQuiz} className="flex-1 bg-blue-600 text-white py-1.5 rounded-lg font-semibold text-sm hover:bg-blue-700 transition">🔄 Try Again</button>
                          <button onClick={() => { setQuizResult(null); hanziWriterRef.current?.animateCharacter(); }} className="flex-1 bg-red-600 text-white py-1.5 rounded-lg font-semibold text-sm hover:bg-red-700 transition">▶️ Animate</button>
                        </div>
                      </div>
                    )}

                    {/* Controls */}
                    <div className="flex flex-wrap gap-2 justify-center">
                      <button onClick={() => { if (isQuizRef.current) { hanziWriterRef.current?.cancelQuiz(); isQuizRef.current = false; setQuizLive(null); } setQuizResult(null); hanziWriterRef.current?.animateCharacter(); }}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-red-700 transition">▶️ Animate Strokes</button>
                      <button onClick={startQuiz}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-blue-700 transition">✏️ Quiz — Draw It!</button>
                      <button onClick={() => { if (isQuizRef.current) { hanziWriterRef.current?.cancelQuiz(); isQuizRef.current = false; } setQuizLive(null); setQuizResult(null); hanziWriterRef.current?.hideCharacter(); setTimeout(() => hanziWriterRef.current?.showOutline(), 50); }}
                        className="bg-gray-500 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-600 transition">🔄 Reset</button>
                      <button onClick={() => { if (isQuizRef.current) { hanziWriterRef.current?.cancelQuiz(); isQuizRef.current = false; setQuizLive(null); } setQuizResult(null); hanziWriterRef.current?.loopCharacterAnimation(); }}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-green-700 transition">🔁 Loop</button>
                    </div>

                    <div className="mt-4 bg-yellow-50 p-3 rounded-xl border border-yellow-200 text-xs text-gray-700">
                      <strong>💡 How to use:</strong> Click a character to auto-animate its stroke order. Press <em>Quiz — Draw It!</em> to draw each stroke yourself. See your <strong>accuracy score</strong> when done. Strokes appear in <span className="text-red-600 font-bold">red</span>.
                    </div>
                  </div>

                  {/* RIGHT — character + vocab picker */}
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">All characters</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {Array.from(new Set(displayVocab.flatMap(v => v.word.split('')))).map((char, ci) => (
                        <button key={ci} onClick={() => setSelectedChar(char)} title={`Select ${char}`}
                          className={`w-12 h-12 rounded-xl border-2 text-2xl font-bold transition relative ${selectedChar === char ? 'border-red-600 bg-red-50 text-red-700 shadow-md scale-110' : 'border-gray-200 bg-white text-gray-700 hover:border-red-400 hover:bg-red-50 hover:scale-105'
                            }`}
                          style={{ fontFamily: '"SimSun", "宋体", "STSong", serif' }}
                        >
                          {char}
                          {selectedChar === char && charReady && <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border border-white" />}
                        </button>
                      ))}
                    </div>

                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Vocabulary words</p>
                    <div className="grid grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
                      {displayVocab.map((vocab, idx) => (
                        <div key={idx} onClick={() => setSelectedChar(vocab.word.charAt(0))}
                          className={`p-3 rounded-xl border-2 transition cursor-pointer ${vocab.word.includes(selectedChar) ? 'border-red-500 bg-red-50 shadow-sm' : 'border-gray-200 bg-white hover:border-red-400 hover:bg-red-50'
                            }`}>
                          <div className="flex items-start justify-between mb-1">
                            <div className="flex flex-wrap gap-0.5">
                              {vocab.word.split('').map((ch, ci) => (
                                <button key={ci} onClick={(e) => { e.stopPropagation(); setSelectedChar(ch); }}
                                  className={`text-2xl font-bold leading-none rounded px-0.5 transition ${selectedChar === ch ? 'text-red-600 bg-red-100' : 'text-gray-800 hover:text-red-600 hover:bg-red-50'
                                    }`}
                                  style={{ fontFamily: '"SimSun", "宋体", serif' }}
                                  title={`Practice ${ch}`}>{ch}</button>
                              ))}
                            </div>
                            <button onClick={(e) => { e.stopPropagation(); speakChinese(vocab.word); }}
                              className="ml-1 flex-shrink-0 w-7 h-7 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-full flex items-center justify-center text-sm transition"
                              title={`Pronounce ${vocab.word}`}>🔊</button>
                          </div>
                          <p className="text-xs text-blue-600">{vocab.pinyin}</p>
                          <p className="text-xs text-gray-500 truncate">{vocab.meaning}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            )}





            {activeTab === 'speaking' && (
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-4">🗣️ Speaking Practice</h2>
                <div className="bg-orange-50 p-6 rounded border border-orange-200">
                  <p className="text-lg font-semibold mb-4">Pronunciation practice with AI feedback</p>
                  <div className="space-y-4">
                    {displayVocab.slice(0, 3).map((vocab, idx) => (
                      <div key={idx} className="bg-white p-4 rounded border border-orange-200">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="text-xl font-bold">{vocab.word}</p>
                            <p className="text-sm text-gray-600">{vocab.pinyin}</p>
                          </div>
                          <button className="bg-orange-600 text-white px-4 py-2 rounded font-medium hover:bg-orange-700">
                            🎤 Record
                          </button>
                        </div>
                        <div className="text-sm text-gray-500">Translation: {vocab.meaning}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-6 bg-blue-50 p-4 rounded">
                  <p className="text-sm text-gray-700">
                    <strong>💡 Tip:</strong> Click "Record" and pronounce the word clearly. Our AI will analyze your pronunciation and provide feedback.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Panel removed - now floating */}
        </div>
      </div>

      {/* Floating AI Chat Window */}
      {showAiChat && (
        <div className="fixed bottom-28 right-6 w-[390px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col border border-red-200" style={{ height: '520px' }}>
          {/* Header */}
          <div className="bg-red-600 px-4 py-3 rounded-t-2xl flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-xl">🤖</span>
              <div>
                <p className="text-white font-semibold text-sm">AI Lesson Tutor</p>
                <p className="text-red-200 text-xs">
                  {lessonData ? `${lessonData.chapter_name.chinese} · HSK ${params.hskLevel}` : 'Powered by DeepSeek'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setAiMessages([{ role: 'assistant', content: '你好! New conversation. Ask me anything about this lesson!' }])}
                className="text-red-200 hover:text-white text-xs px-2 py-1 rounded border border-red-400 hover:border-white transition"
                title="New chat"
              >New</button>
              <button onClick={() => setShowAiChat(false)} className="hover:bg-red-700 rounded p-1 transition" title="Close">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {aiMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm shadow-sm ${msg.role === 'user'
                  ? 'bg-red-600 text-white rounded-tr-sm'
                  : 'bg-white border border-gray-200 text-gray-800 rounded-tl-sm'}`}>
                  {msg.role === 'assistant' && <span className="text-[10px] font-bold text-red-500 block mb-1">🤖 AI Tutor</span>}
                  <p className="whitespace-pre-wrap leading-relaxed text-[13px]">{msg.content}</p>
                </div>
              </div>
            ))}
            {aiLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-3 py-2 shadow-sm">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick prompts */}
          <div className="px-3 py-2 bg-white border-t border-gray-100 flex-shrink-0">
            <div className="flex flex-wrap gap-1">
              {[
                `Explain the grammar`,
                `How to pronounce "${lessonData?.vocabulary[0]?.word || '你好'}"?`,
                `Example sentences`,
                `Translate the dialogue`,
              ].map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => setAiQuestion(prompt)}
                  className="text-[10px] bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 px-2 py-1 rounded-full transition"
                >{prompt}</button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-200 flex-shrink-0 rounded-b-2xl">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleAiSend()}
                placeholder="Ask anything about this lesson..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-xl text-[12px] text-gray-700 focus:outline-none focus:border-red-500"
                disabled={aiLoading}
                autoFocus
              />
              <button
                onClick={handleAiSend}
                disabled={!aiQuestion.trim() || aiLoading}
                className="w-9 h-9 bg-red-600 hover:bg-red-700 flex items-center justify-center rounded-xl transition disabled:opacity-40 flex-shrink-0"
              >
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

