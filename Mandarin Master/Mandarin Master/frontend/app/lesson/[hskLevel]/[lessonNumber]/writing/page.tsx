'use client';

import { useState, useRef, useEffect, Suspense } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { lessonDatabase } from '@/lib/lessonData';
import { lessonsAPI, Lesson } from '@/lib/api';

/* ─── types ─────────────────────────────────────────────────────────── */
interface QuizResult {
    totalStrokes: number;
    totalMistakes: number;
    accuracy: number;   // 0-100
    grade: string;      // S / A / B / C
    gradeColor: string;
}

interface QuizLive {
    active: boolean;
    currentStroke: number;
    totalStrokes: number;
    mistakesOnCurrent: number;
    totalMistakes: number;
}

/* ─── inner component uses useSearchParams ─────────────────────────── */
function WritingContent({
    params,
}: {
    params: { hskLevel: string; lessonNumber: string };
}) {
    const searchParams = useSearchParams();
    const initialChar = searchParams.get('char') ?? '';

    const [selectedChar, setSelectedChar] = useState<string>(initialChar);
    const [quizLive, setQuizLive] = useState<QuizLive | null>(null);
    const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
    const [charReady, setCharReady] = useState(false);
    const hanziContainerRef = useRef<HTMLDivElement>(null);
    const hanziWriterRef = useRef<any>(null);
    const isQuizRef = useRef(false);

    const { data: apiLesson } = useQuery<Lesson>({
        queryKey: ['lesson', params.hskLevel, params.lessonNumber],
        queryFn: () => lessonsAPI.getLesson(parseInt(params.hskLevel), parseInt(params.lessonNumber)),
        retry: false,
        staleTime: 5 * 60 * 1000,
    });

    const lessonData =
        lessonDatabase[`${params.hskLevel}-${params.lessonNumber}`] ??
        lessonDatabase[params.lessonNumber];

    const apiWords = apiLesson
        ? Array.from(
            new Map(
                apiLesson.lines.flatMap((l) => l.words).map((w) => [w.word, w])
            ).values()
        ).map((w) => ({ word: w.word, pinyin: w.pinyin, meaning: w.meaning }))
        : [];
    const displayVocab = apiWords.length > 0 ? apiWords : (lessonData?.vocabulary ?? []);

    /* auto-select first char once vocab is ready */
    useEffect(() => {
        if (!selectedChar && displayVocab.length > 0) {
            setSelectedChar(displayVocab[0].word.charAt(0));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [displayVocab.length]);

    /* helpers ─────────────────────────────────────────────────────── */
    const calcGrade = (accuracy: number): { grade: string; gradeColor: string } => {
        if (accuracy >= 95) return { grade: 'S', gradeColor: '#7c3aed' };
        if (accuracy >= 80) return { grade: 'A', gradeColor: '#16a34a' };
        if (accuracy >= 60) return { grade: 'B', gradeColor: '#2563eb' };
        return { grade: 'C', gradeColor: '#dc2626' };
    };

    /* best-available Chinese voice ─────────────────────────────── */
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

    const startQuiz = () => {
        if (!hanziWriterRef.current) return;
        setQuizResult(null);
        isQuizRef.current = true;

        // Determine total strokes from the writer character data
        const totalStrokes: number = hanziWriterRef.current._character?.strokes?.length ?? 0;

        setQuizLive({
            active: true,
            currentStroke: 1,
            totalStrokes,
            mistakesOnCurrent: 0,
            totalMistakes: 0,
        });

        hanziWriterRef.current.quiz({
            onCorrectStroke: (strokeData: any) => {
                setQuizLive((prev) => prev ? {
                    ...prev,
                    currentStroke: strokeData.strokeNum + 2,     // next stroke (1-indexed)
                    mistakesOnCurrent: 0,
                    totalMistakes: strokeData.totalMistakes,
                } : null);
            },
            onMistake: (strokeData: any) => {
                setQuizLive((prev) => prev ? {
                    ...prev,
                    mistakesOnCurrent: strokeData.mistakesOnStroke,
                    totalMistakes: strokeData.totalMistakes,
                } : null);
            },
            onComplete: (summary: any) => {
                isQuizRef.current = false;
                const total: number = summary?.totalMistakes ?? 0;
                const strokes: number = hanziWriterRef.current?._character?.strokes?.length ?? 1;
                // perfect = 0 mistakes → 100 %. Every extra mistake costs points.
                const accuracy = Math.max(0, Math.round(100 - (total / strokes) * 25));
                const { grade, gradeColor } = calcGrade(accuracy);
                setQuizLive(null);
                setQuizResult({ totalStrokes: strokes, totalMistakes: total, accuracy, grade, gradeColor });
            },
        });
    };

    /* hanzi-writer: recreate whenever selectedChar changes */
    useEffect(() => {
        if (typeof window === 'undefined') return;
        if (!selectedChar || !hanziContainerRef.current) return;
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
                                el.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;width:280px;height:280px;color:#aaa;font-size:13px;text-align:center;padding:16px;">No stroke data for “${char}”</div>`;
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
    }, [selectedChar]);

    if (!lessonData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-400">Lesson not found.</p>
            </div>
        );
    }

    const currentVocab = displayVocab.find((v) => v.word.includes(selectedChar));

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Red banner */}
            <div className="w-full bg-red-600 py-8 px-8">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <Link
                        href={`/lesson/${params.hskLevel}/${params.lessonNumber}`}
                        className="bg-white px-5 py-2 rounded text-black text-sm font-medium hover:bg-gray-100"
                    >
                        ← Back to Lesson
                    </Link>

                    <div className="flex items-center gap-4">
                        <span className="text-white text-[64px] font-bold leading-none">
                            {params.lessonNumber}
                        </span>
                        <div className="text-left">
                            <p
                                className="text-white text-[20px] font-bold leading-tight"
                                style={{ fontFamily: '"SimSun", "宋体", serif' }}
                            >
                                {lessonData.chapter_name.chinese}
                            </p>
                            <p className="text-white text-[14px] leading-tight mt-0.5">
                                {lessonData.chapter_name.pinyin}
                            </p>
                            <p className="text-red-200 text-[12px] leading-tight mt-0.5">
                                {lessonData.chapter_name.english}
                            </p>
                        </div>
                    </div>

                    <div className="bg-white/20 border border-white/40 px-5 py-2 rounded text-white text-sm font-semibold">
                        HSK {params.hskLevel}
                    </div>
                </div>
            </div>

            {/* Sub-nav breadcrumb */}
            <div className="w-full bg-white border-b border-gray-200 px-8 py-3">
                <div className="max-w-7xl mx-auto flex items-center gap-3">
                    <Link
                        href={`/lesson/${params.hskLevel}/${params.lessonNumber}`}
                        className="px-4 py-1.5 rounded bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200"
                    >
                        📖 Text
                    </Link>
                    <Link
                        href={`/lesson/${params.hskLevel}/${params.lessonNumber}/vocabulary`}
                        className="px-4 py-1.5 rounded bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200"
                    >
                        📚 Vocabulary
                    </Link>
                    <span className="px-4 py-1.5 rounded bg-red-600 text-white text-sm font-medium cursor-default">
                        ✍️ Writing
                    </span>
                </div>
            </div>

            {/* Main content */}
            <div className="max-w-7xl mx-auto px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* LEFT — writer canvas */}
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-1">✍️ Character Writing</h1>
                        <p className="text-sm text-gray-500 mb-5">
                            Select a character, then animate its strokes or practise drawing.
                        </p>

                        {/* Current char info card */}
                        {selectedChar && (
                            <div className="flex items-center gap-4 mb-5 bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                                <span
                                    className="text-6xl font-bold text-gray-800 leading-none"
                                    style={{ fontFamily: '"SimSun", "宋体", serif' }}
                                >
                                    {selectedChar}
                                </span>
                                <div className="flex-1">
                                    <p className="text-base font-semibold text-gray-800">
                                        {currentVocab?.meaning ?? ''}
                                    </p>
                                    <p className="text-sm text-blue-600">{currentVocab?.pinyin ?? ''}</p>
                                    {currentVocab && currentVocab.word.length > 1 && (
                                        <p className="text-xs text-gray-400 mt-0.5">
                                            Part of: {currentVocab.word}
                                        </p>
                                    )}
                                </div>
                                <div className="flex flex-col items-center gap-1">
                                    <button
                                        onClick={() => speakChinese(selectedChar)}
                                        className="w-10 h-10 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-full flex items-center justify-center text-lg transition"
                                        title="Pronounce this character"
                                    >🔊</button>
                                    <span className="text-[10px] text-gray-400">Speak</span>
                                </div>
                            </div>
                        )}

                        {/* Canvas */}
                        <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 mb-4 shadow-sm flex flex-col items-center gap-3">
                            <div style={{ position: 'relative', width: 280, height: 280 }}>
                                {/* grid guide lines */}
                                <svg
                                    style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none', zIndex: 0 }}
                                    width={280}
                                    height={280}
                                >
                                    <line x1="140" y1="0" x2="140" y2="280" stroke="#e5e7eb" strokeWidth="1" strokeDasharray="4,4" />
                                    <line x1="0" y1="140" x2="280" y2="140" stroke="#e5e7eb" strokeWidth="1" strokeDasharray="4,4" />
                                    <rect x="1" y="1" width="278" height="278" rx="4" fill="none" stroke="#d1d5db" strokeWidth="1.5" />
                                </svg>
                                {/* hanzi-writer mounts here */}
                                <div
                                    ref={hanziContainerRef}
                                    style={{ position: 'absolute', top: 0, left: 0, width: 280, height: 280, zIndex: 1 }}
                                />
                            </div>

                            {/* ── Live quiz progress bar ── */}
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

                        {/* ── Quiz Result Card ── */}
                        {quizResult && (
                            <div className="mb-4 rounded-2xl border-2 overflow-hidden shadow-md"
                                style={{ borderColor: quizResult.gradeColor }}>
                                <div className="px-5 py-3 text-white font-bold text-sm flex items-center justify-between"
                                    style={{ backgroundColor: quizResult.gradeColor }}>
                                    <span>🎉 Quiz Complete!</span>
                                    <span className="text-2xl font-black">Grade: {quizResult.grade}</span>
                                </div>
                                <div className="bg-white px-5 py-4 flex items-center gap-6">
                                    {/* Big accuracy ring */}
                                    <div className="flex-shrink-0 flex flex-col items-center">
                                        <svg width="80" height="80" viewBox="0 0 80 80">
                                            <circle cx="40" cy="40" r="34" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                                            <circle
                                                cx="40" cy="40" r="34" fill="none"
                                                stroke={quizResult.gradeColor}
                                                strokeWidth="8"
                                                strokeLinecap="round"
                                                strokeDasharray={`${2 * Math.PI * 34}`}
                                                strokeDashoffset={`${2 * Math.PI * 34 * (1 - quizResult.accuracy / 100)}`}
                                                transform="rotate(-90 40 40)"
                                                style={{ transition: 'stroke-dashoffset 0.8s ease' }}
                                            />
                                            <text x="40" y="45" textAnchor="middle" fontSize="16" fontWeight="bold" fill={quizResult.gradeColor}>
                                                {quizResult.accuracy}%
                                            </text>
                                        </svg>
                                        <span className="text-xs text-gray-400 mt-1">Accuracy</span>
                                    </div>
                                    <div className="flex-1 space-y-1.5">
                                        <p className="text-sm text-gray-600">
                                            <strong>{quizResult.totalStrokes}</strong> strokes completed
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            <strong className={quizResult.totalMistakes > 0 ? 'text-red-500' : 'text-green-600'}>
                                                {quizResult.totalMistakes}
                                            </strong> total mistake{quizResult.totalMistakes !== 1 ? 's' : ''}
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            {quizResult.accuracy === 100 && '🏆 Flawless! Perfect stroke order!'}
                                            {quizResult.accuracy >= 80 && quizResult.accuracy < 100 && '👍 Great job! Almost perfect.'}
                                            {quizResult.accuracy >= 60 && quizResult.accuracy < 80 && '📖 Good effort — keep practising!'}
                                            {quizResult.accuracy < 60 && '💪 Keep going — practice makes perfect!'}
                                        </p>
                                    </div>
                                </div>
                                <div className="bg-gray-50 px-5 py-3 flex gap-2">
                                    <button
                                        onClick={startQuiz}
                                        className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold text-sm hover:bg-blue-700 transition"
                                    >
                                        🔄 Try Again
                                    </button>
                                    <button
                                        onClick={() => {
                                            setQuizResult(null);
                                            hanziWriterRef.current?.animateCharacter();
                                        }}
                                        className="flex-1 bg-red-600 text-white py-2 rounded-lg font-semibold text-sm hover:bg-red-700 transition"
                                    >
                                        ▶️ Animate
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Controls */}
                        <div className="flex flex-wrap gap-2 justify-center">
                            <button
                                onClick={() => {
                                    if (isQuizRef.current) { hanziWriterRef.current?.cancelQuiz(); isQuizRef.current = false; setQuizLive(null); }
                                    setQuizResult(null);
                                    hanziWriterRef.current?.animateCharacter();
                                }}
                                className="bg-red-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-red-700 transition"
                            >
                                ▶️ Animate Strokes
                            </button>
                            <button
                                onClick={startQuiz}
                                className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-700 transition"
                            >
                                ✏️ Quiz — Draw It!
                            </button>
                            <button
                                onClick={() => {
                                    if (isQuizRef.current) { hanziWriterRef.current?.cancelQuiz(); isQuizRef.current = false; }
                                    setQuizLive(null);
                                    setQuizResult(null);
                                    hanziWriterRef.current?.hideCharacter();
                                    setTimeout(() => hanziWriterRef.current?.showOutline(), 50);
                                }}
                                className="bg-gray-500 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-gray-600 transition"
                            >
                                🔄 Reset
                            </button>
                            <button
                                onClick={() => {
                                    if (isQuizRef.current) { hanziWriterRef.current?.cancelQuiz(); isQuizRef.current = false; setQuizLive(null); }
                                    setQuizResult(null);
                                    hanziWriterRef.current?.loopCharacterAnimation();
                                }}
                                className="bg-green-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-green-700 transition"
                            >
                                🔁 Loop
                            </button>
                        </div>

                        <div className="mt-4 bg-yellow-50 p-4 rounded-xl border border-yellow-200 text-xs text-gray-700">
                            <strong>💡 How to use:</strong>{' '}
                            Click a character on the right — it loads and <em>auto-animates</em> the stroke order.{' '}
                            Press <em>Quiz — Draw It!</em> to practise drawing each stroke with your mouse or finger.{' '}
                            When you finish, you&apos;ll see your <strong>accuracy score</strong> and a grade.{' '}
                            Strokes are drawn in <span className="text-red-600 font-bold">red</span>.
                        </div>
                    </div>

                    {/* RIGHT — character / word picker */}
                    <div>
                        <h2 className="text-xl font-bold text-gray-800 mb-1">Select a Character</h2>
                        <p className="text-sm text-gray-500 mb-4">
                            {displayVocab.length} vocabulary words in this chapter.{' '}
                            <span className="text-red-500 font-medium">Click any character to load &amp; animate it.</span>
                        </p>

                        {/* Individual character buttons — deduplicated */}
                        <div className="mb-6">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                                All characters
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {Array.from(new Set(displayVocab.flatMap((v) => v.word.split(''))))
                                    .map((char, ci) => (
                                        <button
                                            key={ci}
                                            onClick={() => setSelectedChar(char)}
                                            title={`Select ${char}`}
                                            className={`w-12 h-12 rounded-xl border-2 text-2xl font-bold transition relative ${selectedChar === char
                                                ? 'border-red-600 bg-red-50 text-red-700 shadow-md scale-110'
                                                : 'border-gray-200 bg-white text-gray-700 hover:border-red-400 hover:bg-red-50 hover:scale-105'
                                                }`}
                                            style={{ fontFamily: '"SimSun", "宋体", "STSong", serif' }}
                                        >
                                            {char}
                                            {selectedChar === char && charReady && (
                                                <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border border-white" />
                                            )}
                                        </button>
                                    ))}
                            </div>
                        </div>

                        {/* Vocabulary word cards */}
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                                Vocabulary words
                            </p>
                            <div className="grid grid-cols-2 gap-3 max-h-[520px] overflow-y-auto pr-1">
                                {displayVocab.map((vocab, idx) => (
                                    <div
                                        key={idx}
                                        onClick={() => setSelectedChar(vocab.word.charAt(0))}
                                        className={`p-4 rounded-xl border-2 transition cursor-pointer ${vocab.word.includes(selectedChar)
                                            ? 'border-red-500 bg-red-50 shadow-sm'
                                            : 'border-gray-200 bg-white hover:border-red-400 hover:bg-red-50'
                                            }`}
                                    >
                                        {/* Top row: characters + speak button */}
                                        <div className="flex items-start justify-between mb-1">
                                            <div className="flex flex-wrap gap-0.5">
                                                {vocab.word.split('').map((ch, ci) => (
                                                    <button
                                                        key={ci}
                                                        onClick={(e) => { e.stopPropagation(); setSelectedChar(ch); }}
                                                        className={`text-2xl font-bold leading-none rounded px-0.5 transition ${selectedChar === ch
                                                            ? 'text-red-600 bg-red-100'
                                                            : 'text-gray-800 hover:text-red-600 hover:bg-red-50'
                                                            }`}
                                                        style={{ fontFamily: '"SimSun", "宋体", serif' }}
                                                        title={`Practice writing ${ch}`}
                                                    >
                                                        {ch}
                                                    </button>
                                                ))}
                                            </div>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); speakChinese(vocab.word); }}
                                                className="ml-1 flex-shrink-0 w-7 h-7 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-full flex items-center justify-center text-sm transition"
                                                title={`Pronounce ${vocab.word}`}
                                            >🔊</button>
                                        </div>
                                        <p className="text-xs text-blue-600">{vocab.pinyin}</p>
                                        <p className="text-xs text-gray-500 truncate">{vocab.meaning}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Prev / Next lesson */}
                <div className="mt-10 flex justify-between">
                    {parseInt(params.lessonNumber) > 1 && (
                        <Link
                            href={`/lesson/${params.hskLevel}/${parseInt(params.lessonNumber) - 1}/writing`}
                            className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 transition"
                        >
                            ← Lesson {parseInt(params.lessonNumber) - 1} Writing
                        </Link>
                    )}
                    <Link
                        href={`/lesson/${params.hskLevel}/${parseInt(params.lessonNumber) + 1}/writing`}
                        className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 transition ml-auto"
                    >
                        Lesson {parseInt(params.lessonNumber) + 1} Writing →
                    </Link>
                </div>
            </div>
        </div>
    );
}

/* ─── page export — wraps WritingContent in Suspense ───────────────── */
export default function WritingPage({
    params,
}: {
    params: { hskLevel: string; lessonNumber: string };
}) {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center">
                    <p className="text-gray-400">Loading…</p>
                </div>
            }
        >
            <WritingContent params={params} />
        </Suspense>
    );
}
