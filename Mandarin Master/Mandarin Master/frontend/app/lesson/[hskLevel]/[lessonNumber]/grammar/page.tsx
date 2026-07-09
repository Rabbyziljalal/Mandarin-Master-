'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { lessonDatabase } from '@/lib/lessonData';

export default function GrammarPage() {
    const params = useParams();
    const hskLevel = params.hskLevel as string;
    const lessonNumber = params.lessonNumber as string;

    const lessonData =
        lessonDatabase[`${hskLevel}-${lessonNumber}`] ??
        lessonDatabase[lessonNumber];

    if (!lessonData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-xl font-bold text-gray-700 mb-2">Lesson {lessonNumber} not found</p>
                    <Link href={`/hsk/${hskLevel}`} className="text-red-600 hover:underline text-sm">
                        ← Back to HSK-{hskLevel}
                    </Link>
                </div>
            </div>
        );
    }

    const grammarPoints = lessonData.grammarPoints ?? [];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* ── Red Banner ── */}
            <div className="w-full bg-red-600 py-6 px-8">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    {/* Left: prev lesson */}
                    <div className="flex-1 flex justify-start">
                        {parseInt(lessonNumber) > 1 && (
                            <Link
                                href={`/lesson/${hskLevel}/${parseInt(lessonNumber) - 1}/grammar`}
                                className="bg-white px-4 py-2 rounded text-sm font-medium text-black hover:bg-gray-100"
                                style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                            >
                                &lt; prev lesson
                            </Link>
                        )}
                    </div>

                    {/* Centre: chapter info */}
                    <div className="flex items-center gap-3">
                        <span className="text-white text-[56px] font-bold leading-none">{lessonNumber}</span>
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
                            href={`/lesson/${hskLevel}/${parseInt(lessonNumber) + 1}/grammar`}
                            className="bg-white px-4 py-2 rounded text-sm font-medium text-black hover:bg-gray-100"
                            style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                        >
                            next lesson &gt;
                        </Link>
                    </div>
                </div>
            </div>

            {/* ── Tab nav ── */}
            <div className="w-full bg-white border-b border-gray-200 px-8 py-3">
                <div className="max-w-5xl mx-auto flex items-center gap-2">
                    <Link
                        href={`/lesson/${hskLevel}/${lessonNumber}`}
                        className="px-3 py-1.5 rounded bg-gray-100 text-gray-500 text-sm font-medium hover:bg-gray-200 mr-2"
                        style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                    >
                        ← Lesson
                    </Link>
                    <Link
                        href={`/lesson/${hskLevel}/${lessonNumber}/text/1`}
                        className="px-5 py-1.5 rounded font-medium text-sm transition bg-gray-200 text-gray-600 hover:bg-gray-300"
                        style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                    >
                        📖 Text
                    </Link>
                    <Link
                        href={`/lesson/${hskLevel}/${lessonNumber}/vocabulary`}
                        className="px-5 py-1.5 rounded font-medium text-sm transition bg-gray-200 text-gray-600 hover:bg-gray-300"
                        style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                    >
                        📚 Vocabulary
                    </Link>
                    <span
                        className="px-5 py-1.5 rounded font-medium text-sm bg-red-600 text-white cursor-default"
                        style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                    >
                        📝 Grammar
                    </span>
                    <Link
                        href={`/lesson/${hskLevel}/${lessonNumber}/writing`}
                        className="px-5 py-1.5 rounded font-medium text-sm transition bg-gray-200 text-gray-600 hover:bg-gray-300"
                        style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                    >
                        ✍️ Writing
                    </Link>
                </div>
            </div>

            {/* ── Content ── */}
            <div className="max-w-5xl mx-auto px-8 py-8">

                {/* Summary sentence */}
                {lessonData.grammar && (
                    <div className="bg-red-50 border-l-4 border-red-600 rounded-xl px-6 py-4 mb-8">
                        <p
                            className="text-red-800 text-[15px] leading-relaxed"
                            style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                        >
                            {lessonData.grammar}
                        </p>
                    </div>
                )}

                {/* Grammar points */}
                {grammarPoints.length > 0 ? (
                    <div className="space-y-5">
                        {grammarPoints.map((point, idx) => (
                            <div
                                key={idx}
                                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
                            >
                                {/* Number + title row */}
                                <div className="flex items-start gap-4 mb-3">
                                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-red-600 text-white text-sm font-bold flex items-center justify-center">
                                        {idx + 1}
                                    </span>
                                    <h3
                                        className="text-[17px] font-bold text-gray-900 leading-snug"
                                        style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                                    >
                                        {point.title}
                                    </h3>
                                </div>

                                {/* Description */}
                                <p
                                    className="text-[14px] text-gray-600 leading-relaxed mb-3 ml-12"
                                    style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                                >
                                    {point.description}
                                </p>

                                {/* Example */}
                                {point.example && (
                                    <div className="ml-12 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
                                        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-1"
                                            style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}>
                                            Example
                                        </p>
                                        {/* Split on — to show Chinese and English separately */}
                                        {point.example.includes('—') ? (() => {
                                            const dashIdx = point.example.indexOf('—');
                                            const chinese = point.example.slice(0, dashIdx);
                                            const english = point.example.slice(dashIdx + 1);
                                            return (
                                                <>
                                                    <p
                                                        className="text-[16px] font-medium text-gray-800 mb-1"
                                                        style={{ fontFamily: '"SimSun", "宋体", serif' }}
                                                    >
                                                        {chinese.trim()}
                                                    </p>
                                                    {english && (
                                                        <p
                                                            className="text-[13px] text-gray-500 italic"
                                                            style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                                                        >
                                                            {english.trim()}
                                                        </p>
                                                    )}
                                                </>
                                            );
                                        })() : (
                                            <p
                                                className="text-[15px] text-gray-700"
                                                style={{ fontFamily: '"SimSun", "宋体", serif' }}
                                            >
                                                {point.example}
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    /* Fallback: no structured grammarPoints, show raw grammar string as card */
                    lessonData.grammar && (
                        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                            <div className="flex items-start gap-4">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-red-600 text-white text-sm font-bold flex items-center justify-center">
                                    1
                                </span>
                                <p
                                    className="text-[15px] text-gray-700 leading-relaxed"
                                    style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                                >
                                    {lessonData.grammar}
                                </p>
                            </div>
                        </div>
                    )
                )}

                {/* Exercises */}
                {lessonData.exercises && lessonData.exercises.length > 0 && (
                    <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
                        <h3
                            className="text-[15px] font-bold text-yellow-800 mb-3"
                            style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                        >
                            📝 Practice Exercises
                        </h3>
                        <ol className="space-y-2">
                            {lessonData.exercises.map((ex, i) => (
                                <li key={i} className="flex items-start gap-2">
                                    <span
                                        className="text-yellow-600 font-bold text-sm mt-0.5 flex-shrink-0"
                                        style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                                    >
                                        {i + 1}.
                                    </span>
                                    <p
                                        className="text-[14px] text-yellow-900"
                                        style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                                    >
                                        {ex}
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </div>
                )}

                {/* Prev / Next navigation */}
                <div className="mt-10 flex justify-between items-center">
                    {parseInt(lessonNumber) > 1 ? (
                        <Link
                            href={`/lesson/${hskLevel}/${parseInt(lessonNumber) - 1}/grammar`}
                            className="bg-red-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition"
                            style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                        >
                            ← Lesson {parseInt(lessonNumber) - 1} Grammar
                        </Link>
                    ) : <span />}
                    <Link
                        href={`/lesson/${hskLevel}/${parseInt(lessonNumber) + 1}/grammar`}
                        className="bg-red-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition ml-auto"
                        style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif' }}
                    >
                        Lesson {parseInt(lessonNumber) + 1} Grammar →
                    </Link>
                </div>
            </div>
        </div>
    );
}
