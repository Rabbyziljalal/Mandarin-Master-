'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { lessonsAPI, Lesson } from '@/lib/api';
import { lessonDatabase } from '@/lib/lessonData';

export default function HSK3Page() {
    const hskLevel = 3;
    const totalChapters = 20;

    const [lessons, setLessons] = useState<Lesson[] | undefined>(undefined);
    useEffect(() => {
        lessonsAPI.getLessonsByHSK(hskLevel).then(setLessons).catch(() => { });
    }, []);

    // Build chapter list: merge DB lessons with static chapter names
    const chapters = Array.from({ length: totalChapters }, (_, i) => {
        const lessonNum = i + 1;
        const staticData = lessonDatabase[`3-${lessonNum}`];
        const dbLesson = lessons?.find(l => l.lessonNumber === lessonNum);
        return dbLesson ?? {
            _id: `placeholder-${lessonNum}`,
            lessonNumber: lessonNum,
            hskLevel: hskLevel,
            title: staticData?.chapter_name?.english ?? `Chapter ${lessonNum}`,
            lines: [{
                lineId: `placeholder-${lessonNum}`,
                chinese: staticData?.chapter_name?.chinese ?? '待定',
                pinyin: staticData?.chapter_name?.pinyin ?? '',
                translation: staticData?.chapter_name?.english ?? '',
                words: [],
            }],
            grammarPoints: [],
        };
    });

    return (
        <div className="min-h-screen bg-gray-50">

            {/* ── Hero ── */}
            <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #faf5ff 0%, #ede9fe 50%, #fce7f3 100%)' }}>
                <div className="absolute right-[-20px] top-1/2 -translate-y-1/2 text-[22rem] font-black leading-none pointer-events-none select-none animate-float-char" style={{ color: 'rgba(139,92,246,0.09)', fontFamily: 'serif' }}>三</div>
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-400 via-violet-400 to-fuchsia-400" />

                <div className="relative max-w-3xl mx-auto px-6 py-16 flex flex-col items-center text-center">
                    <Link href="/lessons" className="inline-flex items-center gap-1.5 text-purple-600 hover:text-purple-800 text-sm mb-8 transition-colors group font-medium animate-fade-in-up">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
                        All Levels
                    </Link>
                    <div className="flex flex-wrap gap-2 justify-center mb-5 animate-fade-in-up anim-delay-100">
                        <span className="px-3 py-1 rounded-full bg-purple-500 text-white text-[11px] font-bold tracking-widest uppercase">Intermediate I</span>
                        <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-[11px] font-medium">HSK Standard Course</span>
                    </div>
                    <h1 className="text-6xl sm:text-7xl font-black tracking-tight leading-[0.9] mb-5 text-gray-900 animate-fade-in-up anim-delay-200">
                        HSK<br /><span className="text-purple-500">Level 3</span>
                    </h1>
                    <p className="text-gray-500 text-[15px] max-w-lg leading-relaxed mb-8 animate-fade-in-up anim-delay-300">
                        Advance to intermediate level with complex conversations, expanded vocabulary, and sophisticated grammar structures.
                    </p>
                    <div className="flex items-center justify-center gap-7 mb-9 animate-fade-in-up anim-delay-400">
                        <div>
                            <p className="text-3xl font-black text-gray-900">{totalChapters}</p>
                            <p className="text-purple-500 text-[11px] uppercase tracking-wider mt-0.5 font-semibold">Lessons</p>
                        </div>
                        <div className="w-px h-10 bg-gray-200" />
                        <div>
                            <p className="text-3xl font-black text-gray-900">600</p>
                            <p className="text-purple-500 text-[11px] uppercase tracking-wider mt-0.5 font-semibold">Words</p>
                        </div>
                        <div className="w-px h-10 bg-gray-200" />
                        <div>
                            <p className="text-3xl font-black text-gray-900">{lessons ? lessons.reduce((s, l) => s + l.grammarPoints.length, 0) : '—'}</p>
                            <p className="text-purple-500 text-[11px] uppercase tracking-wider mt-0.5 font-semibold">Grammar</p>
                        </div>
                    </div>
                    <Link href="/ai-chat" className="inline-flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white font-bold px-6 py-3 rounded-xl transition shadow-lg text-sm animate-fade-in-up anim-delay-500 btn-pulse-purple">
                        🤖 Practice with AI Tutor
                    </Link>
                </div>
            </div>

            {/* ── Chapter grid ── */}
            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="mb-8">
                    <h2 className="text-2xl font-black text-gray-900">Course Chapters</h2>
                    <p className="text-gray-400 text-sm mt-1">{totalChapters} lessons • intermediate level</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {chapters.map((lesson, i) => {
                        const cn = lessonDatabase[`3-${lesson.lessonNumber}`]?.chapter_name;
                        const title = cn?.chinese || (lesson.lines?.[0]?.chinese ?? '');
                        const subtitle = cn?.english || (lesson.lines?.[0]?.translation ?? '');
                        return (
                            <Link
                                key={lesson._id}
                                href={`/lesson/${hskLevel}/${lesson.lessonNumber}`}
                                style={{ animationDelay: `${0.1 + i * 0.04}s` }}
                                className="group relative bg-white rounded-2xl p-5 border-2 border-gray-100 shadow-sm hover:border-purple-400 hover:shadow-md hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col animate-fade-in-up"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <span className="text-4xl font-black text-purple-100 group-hover:text-purple-200 transition-colors leading-none">
                                        {String(lesson.lessonNumber).padStart(2, '0')}
                                    </span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-300 group-hover:text-purple-500 group-hover:translate-x-0.5 transition-all mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                                </div>
                                <p className="text-lg font-bold text-gray-900 leading-snug mb-1.5 flex-1">{title}</p>
                                <p className="text-xs text-gray-400 leading-relaxed">{subtitle}</p>
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-400 to-fuchsia-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
