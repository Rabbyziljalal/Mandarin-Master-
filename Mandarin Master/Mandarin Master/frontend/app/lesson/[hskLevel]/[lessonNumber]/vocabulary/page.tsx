'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { lessonDatabase } from '@/lib/lessonData';
import { lessonsAPI, Lesson } from '@/lib/api';

export default function VocabularyPage({
    params,
}: {
    params: { hskLevel: string; lessonNumber: string };
}) {
    const [search, setSearch] = useState('');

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
                apiLesson.lines.flatMap(l => l.words).map(w => [w.word, w])
            ).values()
        ).map(w => ({ word: w.word, pinyin: w.pinyin, meaning: w.meaning }))
        : [];
    const displayVocab = apiWords.length > 0 ? apiWords : (lessonData?.vocabulary ?? []);

    const filtered = search.trim()
        ? displayVocab.filter(
            v =>
                v.word.includes(search) ||
                v.pinyin.toLowerCase().includes(search.toLowerCase()) ||
                v.meaning.toLowerCase().includes(search.toLowerCase())
        )
        : displayVocab;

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
                <p className="text-gray-500">Lesson not found.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Red Banner */}
            <div className="w-full bg-red-600 py-8 px-8">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    {/* Left: back to lesson */}
                    <Link
                        href={`/lesson/${params.hskLevel}/${params.lessonNumber}`}
                        className="bg-white px-5 py-2 rounded text-black text-sm font-medium hover:bg-gray-100"
                    >
                        ← Back to Lesson
                    </Link>

                    {/* Centre: chapter info */}
                    <div className="flex items-center gap-4 text-center">
                        <span className="text-white text-[64px] font-bold leading-none">{params.lessonNumber}</span>
                        <div className="text-left">
                            <p className="text-white text-[20px] font-bold leading-tight font-chinese">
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

                    {/* Right: HSK badge */}
                    <div className="bg-white/20 border border-white/40 px-5 py-2 rounded text-white text-sm font-semibold">
                        HSK {params.hskLevel}
                    </div>
                </div>
            </div>

            {/* Sub-nav */}
            <div className="w-full bg-white border-b border-gray-200 px-8 py-3">
                <div className="max-w-7xl mx-auto flex items-center gap-3">
                    <Link
                        href={`/lesson/${params.hskLevel}/${params.lessonNumber}`}
                        className="px-4 py-1.5 rounded bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200"
                    >
                        📖 Text
                    </Link>
                    <span className="px-4 py-1.5 rounded bg-red-600 text-white text-sm font-medium">
                        📚 Vocabulary
                    </span>
                    <Link
                        href={`/lesson/${params.hskLevel}/${params.lessonNumber}/writing`}
                        className="px-4 py-1.5 rounded bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200"
                    >
                        ✍️ Writing
                    </Link>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-8 py-8">
                {/* Header + search */}
                <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">📚 Vocabulary</h1>
                        <p className="text-gray-500 text-sm mt-1">
                            {displayVocab.length} words{apiWords.length > 0 && ' • from database'}
                        </p>
                    </div>
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search words, pinyin or meaning…"
                        className="border border-gray-300 rounded-lg px-4 py-2 text-sm w-72 focus:outline-none focus:border-red-400"
                    />
                </div>

                {/* Quick-reference grid */}
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 mb-10">
                    {filtered.map((vocab, idx) => (
                        <button
                            key={idx}
                            onClick={() => playSound(vocab.word)}
                            className="bg-white rounded-xl border border-gray-200 p-3 text-left hover:border-red-400 hover:shadow-md transition group"
                        >
                            <p
                                className="text-2xl font-bold text-gray-800 group-hover:text-red-600 transition mb-1 leading-none"
                                style={{ fontFamily: '"SimSun", "宋体", serif' }}
                            >
                                {vocab.word}
                            </p>
                            <p className="text-xs text-blue-600">{vocab.pinyin}</p>
                            <p className="text-xs text-gray-500 truncate">{vocab.meaning}</p>
                        </button>
                    ))}
                </div>

                {/* Detailed list */}
                <div className="space-y-4">
                    {filtered.map((vocab, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition p-5"
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-4 flex-1">
                                    {/* Chinese character */}
                                    <div
                                        className="text-5xl font-bold text-gray-800 cursor-pointer hover:text-red-600 transition select-none"
                                        style={{ fontFamily: '"SimSun", "宋体", serif' }}
                                        onClick={() => playSound(vocab.word)}
                                        title="Click to hear"
                                    >
                                        {vocab.word}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-base font-semibold text-gray-800 mb-0.5">{vocab.meaning}</p>
                                        <p className="text-sm text-blue-600">{vocab.pinyin}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 ml-4">
                                    <button
                                        onClick={() => playSound(vocab.word)}
                                        className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-red-700 transition"
                                    >
                                        🔊 Play
                                    </button>
                                    <Link
                                        href={`/lesson/${params.hskLevel}/${params.lessonNumber}/writing?char=${encodeURIComponent(vocab.word.charAt(0))}`}
                                        className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-700 transition"
                                    >
                                        ✍️ Write
                                    </Link>
                                    <span className="bg-gray-100 text-gray-500 px-2 py-1 rounded text-xs font-bold">
                                        #{idx + 1}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-16 text-gray-400">
                        <p className="text-4xl mb-3">🔍</p>
                        <p className="text-lg">No words match "{search}"</p>
                    </div>
                )}

                {/* Navigation */}
                <div className="mt-10 flex justify-between">
                    {parseInt(params.lessonNumber) > 1 && (
                        <Link
                            href={`/lesson/${params.hskLevel}/${parseInt(params.lessonNumber) - 1}/vocabulary`}
                            className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 transition"
                        >
                            ← Lesson {parseInt(params.lessonNumber) - 1} Vocabulary
                        </Link>
                    )}
                    <Link
                        href={`/lesson/${params.hskLevel}/${parseInt(params.lessonNumber) + 1}/vocabulary`}
                        className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 transition ml-auto"
                    >
                        Lesson {parseInt(params.lessonNumber) + 1} Vocabulary →
                    </Link>
                </div>
            </div>
        </div>
    );
}
