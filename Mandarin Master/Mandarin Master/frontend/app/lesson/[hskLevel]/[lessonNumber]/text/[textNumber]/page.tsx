'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { lessonDatabase } from '@/lib/lessonData';
import { lessonsAPI, Lesson } from '@/lib/api';

export default function TextPage() {
    const params = useParams();
    const hskLevel = params.hskLevel as string;
    const lessonNumber = params.lessonNumber as string;
    const textNumber = params.textNumber as string;

    // Fetch API lesson (for possible future use / vocab)
    const { data: apiLesson } = useQuery<Lesson>({
        queryKey: ['lesson', hskLevel, lessonNumber],
        queryFn: () => lessonsAPI.getLesson(parseInt(hskLevel), parseInt(lessonNumber)),
        retry: false,
        staleTime: 5 * 60 * 1000,
    });

    // HSK-2+ uses "2-1" keys; HSK-1 uses plain "1" keys
    const lessonData =
        lessonDatabase[`${hskLevel}-${lessonNumber}`] ??
        lessonDatabase[lessonNumber];

    const playSound = (text: string) => {
        if ('speechSynthesis' in window) {
            const u = new SpeechSynthesisUtterance(text);
            u.lang = 'zh-CN';
            u.rate = 0.8;
            window.speechSynthesis.speak(u);
        }
    };

    if (!lessonData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-xl font-bold text-gray-700 mb-2">
                        Lesson {lessonNumber} not found
                    </p>
                    <Link href={`/hsk/${hskLevel}`} className="text-red-600 hover:underline text-sm">
                        ← Back to HSK-{hskLevel}
                    </Link>
                </div>
            </div>
        );
    }

    // Build the list of text tabs that actually exist
    const textKeys = (['text1', 'text2', 'text3', 'text4'] as const).filter(
        (k) => !!(lessonData.texts?.[k] ?? lessonData.dialogues[k])
    );

    const currentKey = (['text1', 'text2', 'text3', 'text4'] as const)[
        parseInt(textNumber) - 1
    ];
    const textData = lessonData.texts?.[currentKey];
    const fallbackDialogue = lessonData.dialogues[currentKey];

    // Convert flat dialogue string (——-separated) into exchange objects
    const getFallbackExchanges = () => {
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

    const exchanges = textData?.exchanges ?? getFallbackExchanges();
    const location = textData?.location ?? null;

    return (
        <div className="min-h-screen bg-gray-50">
            {/* ── Red Banner ── */}
            <div className="w-full bg-red-600 py-6 px-8">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    {/* Left: prev lesson */}
                    <div className="flex-1 flex justify-start">
                        {parseInt(lessonNumber) > 1 && (
                            <Link
                                href={`/lesson/${hskLevel}/${parseInt(lessonNumber) - 1}/text/1`}
                                className="bg-white px-4 py-2 rounded text-sm font-medium text-black hover:bg-gray-100"
                            >
                                &lt; prev lesson
                            </Link>
                        )}
                    </div>

                    {/* Centre: chapter info */}
                    <div className="flex items-center gap-3">
                        <span className="text-white text-[56px] font-bold leading-none">
                            {lessonNumber}
                        </span>
                        <div className="text-left">
                            <p
                                className="text-white text-[18px] font-bold leading-tight"
                                style={{ fontFamily: '"SimSun", "宋体", serif' }}
                            >
                                {lessonData.chapter_name.chinese}
                            </p>
                            <p
                                className="text-white text-[13px] leading-tight mt-0.5"
                                style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                            >
                                {lessonData.chapter_name.pinyin}
                            </p>
                            <p
                                className="text-red-200 text-[11px] leading-tight mt-0.5"
                                style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                            >
                                {lessonData.chapter_name.english}
                            </p>
                        </div>
                    </div>

                    {/* Right: next lesson */}
                    <div className="flex-1 flex justify-end">
                        <Link
                            href={`/lesson/${hskLevel}/${parseInt(lessonNumber) + 1}/text/1`}
                            className="bg-white px-4 py-2 rounded text-sm font-medium text-black hover:bg-gray-100"
                            style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                        >
                            next lesson &gt;
                        </Link>
                    </div>
                </div>
            </div>

            {/* ── Text tabs ── */}
            <div className="w-full bg-white border-b border-gray-200 px-8 py-3">
                <div className="max-w-5xl mx-auto flex items-center gap-2">
                    {/* Back to lesson overview */}
                    <Link
                        href={`/lesson/${hskLevel}/${lessonNumber}`}
                        className="px-3 py-1.5 rounded bg-gray-100 text-gray-500 text-sm font-medium hover:bg-gray-200 mr-2"
                        style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                    >
                        ← Lesson
                    </Link>

                    {textKeys.map((key, i) => {
                        const n = (i + 1).toString();
                        const active = textNumber === n;
                        return (
                            <Link
                                key={key}
                                href={`/lesson/${hskLevel}/${lessonNumber}/text/${n}`}
                                className={`px-5 py-1.5 rounded font-medium text-sm transition ${active
                                    ? 'bg-red-600 text-white'
                                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                                    }`}
                                style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                            >
                                Text {n}
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* ── Dialogue ── */}
            <div className="max-w-5xl mx-auto px-8 py-8">
                {/* Location badge */}
                {location && (
                    <div className="flex items-center gap-2 mb-5">
                        <span className="text-red-500 text-sm">📍</span>
                        <span
                            className="text-sm font-semibold text-gray-500"
                            style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                        >
                            {location}
                        </span>
                    </div>
                )}

                {exchanges.length > 0 ? (
                    <div className="space-y-1">
                        {exchanges.map((ex, idx) => (
                            <div
                                key={idx}
                                className={`flex ${ex.speaker === 'B' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[58%] rounded-2xl px-3 py-2 shadow-sm ${ex.speaker === 'A'
                                        ? 'bg-red-600 text-white rounded-tl-sm'
                                        : 'bg-white border border-gray-200 text-gray-800 rounded-tr-sm'
                                        }`}
                                >
                                    {/* Speaker label */}
                                    <div
                                        className={`text-[9px] font-bold mb-0.5 ${ex.speaker === 'A' ? 'text-red-200' : 'text-gray-400'
                                            }`}
                                        style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                                    >
                                        {ex.speaker}
                                    </div>

                                    {/* Chinese text — SimSun, clickable per character */}
                                    <p
                                        className={`text-[17px] font-medium leading-snug mb-1 ${ex.speaker === 'A' ? 'text-white' : 'text-gray-800'
                                            }`}
                                        style={{ fontFamily: '"SimSun", "宋体", serif' }}
                                    >
                                        {ex.chinese.split('').map((char, ci) => (
                                            <span
                                                key={ci}
                                                onClick={() => playSound(char)}
                                                className="cursor-pointer hover:opacity-60 inline-block transition-opacity"
                                                title={char}
                                            >
                                                {char}
                                            </span>
                                        ))}
                                    </p>

                                    {/* Pinyin — Poppins italic */}
                                    {ex.pinyin && (
                                        <p
                                            className={`text-[13px] mb-0.5 italic ${ex.speaker === 'A' ? 'text-red-100' : 'text-blue-500'
                                                }`}
                                            style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                                        >
                                            {ex.pinyin}
                                        </p>
                                    )}

                                    {/* English — Poppins */}
                                    {ex.english && (
                                        <p
                                            className={`text-[12px] ${ex.speaker === 'A' ? 'text-red-200' : 'text-gray-500'
                                                }`}
                                            style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                                        >
                                            {ex.english}
                                        </p>
                                    )}

                                    {/* Play button */}
                                    <button
                                        onClick={() => playSound(ex.chinese)}
                                        className={`mt-1.5 text-[9px] px-2 py-0.5 rounded-full border transition ${ex.speaker === 'A'
                                            ? 'border-red-300 text-red-100 hover:bg-red-500'
                                            : 'border-gray-300 text-gray-400 hover:bg-gray-100'
                                            }`}
                                        style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                                    >
                                        🔊 play
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-400">
                        <p className="text-4xl mb-2">📭</p>
                        <p style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}>
                            No dialogue available for Text {textNumber}.
                        </p>
                    </div>
                )}

                {/* ── Prev / Next text navigation ── */}
                <div className="mt-8 flex justify-between items-center">
                    {parseInt(textNumber) > 1 ? (
                        <Link
                            href={`/lesson/${hskLevel}/${lessonNumber}/text/${parseInt(textNumber) - 1}`}
                            className="bg-red-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition"
                            style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                        >
                            ← Text {parseInt(textNumber) - 1}
                        </Link>
                    ) : (
                        <span />
                    )}

                    {parseInt(textNumber) < textKeys.length ? (
                        <Link
                            href={`/lesson/${hskLevel}/${lessonNumber}/text/${parseInt(textNumber) + 1}`}
                            className="bg-red-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition ml-auto"
                            style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                        >
                            Text {parseInt(textNumber) + 1} →
                        </Link>
                    ) : (
                        <Link
                            href={`/lesson/${hskLevel}/${parseInt(lessonNumber) + 1}/text/1`}
                            className="bg-gray-700 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition ml-auto"
                            style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                        >
                            Next Lesson →
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
