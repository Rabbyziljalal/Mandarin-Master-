'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { lessonsAPI, Lesson } from '@/lib/api';

export default function HSK2Page() {
    const hskLevel = 2;
    const totalChapters = 15;

    const [lessons, setLessons] = useState<Lesson[] | undefined>(undefined);
    useEffect(() => {
        lessonsAPI.getLessonsByHSK(hskLevel).then(setLessons).catch(() => { });
    }, []);

    // HSK 2 Chapter titles
    const hsk2Chapters = [
        { chinese: '九月去北京旅游最好', translation: 'September is the best time to visit Beijing' },
        { chinese: '我每天六点起床', translation: 'I get up at six every day' },
        { chinese: '左边那个红色的是我的', translation: 'The red one on the left is mine' },
        { chinese: '这个工作是他帮我介绍的', translation: 'He recommended me for this job' },
        { chinese: '就买这件吧', translation: 'Take this one' },
        { chinese: '你怎么不吃了', translation: "Why don't you eat more" },
        { chinese: '你家离公司远吗', translation: 'Do you live far from your company' },
        { chinese: '让我想想再告诉你', translation: "Let me think about it and I'll tell you later" },
        { chinese: '题太多，我没做完', translation: "There were too many questions; I didn't finish all of them" },
        { chinese: '别找了，手机在桌子上呢', translation: "Stop looking for your cell phone; it's on the desk" },
        { chinese: '他比我大三岁', translation: 'He is three years older than me' },
        { chinese: '你穿得太少了', translation: 'You wear too little' },
        { chinese: '门开着呢', translation: 'The door is open' },
        { chinese: '你看过那个电影吗', translation: 'Have you seen that movie' },
        { chinese: '新年就要到了', translation: 'The New Year is coming' },
    ];

    // Create static chapter list as fallback
    const chapters = lessons && lessons.length > 0
        ? lessons
        : hsk2Chapters.map((chapter, i) => ({
            _id: `placeholder-${i + 1}`,
            lessonNumber: i + 1,
            hskLevel: hskLevel,
            title: `Chapter ${i + 1}`,
            lines: [{ chinese: chapter.chinese, pinyin: '', translation: chapter.translation, words: [] }],
            grammarPoints: [],
        }));

    return (
        <div className="min-h-screen bg-gray-50">

            {/* ── Hero ── */}
            <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 50%, #e0e7ff 100%)' }}>
                <div className="absolute right-[-20px] top-1/2 -translate-y-1/2 text-[22rem] font-black leading-none pointer-events-none select-none animate-float-char" style={{ color: 'rgba(59,130,246,0.09)', fontFamily: 'serif' }}>二</div>
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-300" />

                <div className="relative max-w-3xl mx-auto px-6 py-16 flex flex-col items-center text-center">
                    <Link href="/lessons" className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 text-sm mb-8 transition-colors group font-medium animate-fade-in-up">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
                        All Levels
                    </Link>
                    <div className="flex flex-wrap gap-2 justify-center mb-5 animate-fade-in-up anim-delay-100">
                        <span className="px-3 py-1 rounded-full bg-blue-500 text-white text-[11px] font-bold tracking-widest uppercase">Elementary</span>
                        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[11px] font-medium">HSK Standard Course</span>
                    </div>
                    <h1 className="text-6xl sm:text-7xl font-black tracking-tight leading-[0.9] mb-5 text-gray-900 animate-fade-in-up anim-delay-200">
                        HSK<br /><span className="text-blue-500">Level 2</span>
                    </h1>
                    <p className="text-gray-500 text-[15px] max-w-lg leading-relaxed mb-8 animate-fade-in-up anim-delay-300">
                        Build upon your foundation with simple conversations, basic sentence structures, and everyday communication.
                    </p>
                    <div className="flex items-center justify-center gap-7 mb-9 animate-fade-in-up anim-delay-400">
                        <div>
                            <p className="text-3xl font-black text-gray-900">{totalChapters}</p>
                            <p className="text-blue-500 text-[11px] uppercase tracking-wider mt-0.5 font-semibold">Lessons</p>
                        </div>
                        <div className="w-px h-10 bg-gray-200" />
                        <div>
                            <p className="text-3xl font-black text-gray-900">300</p>
                            <p className="text-blue-500 text-[11px] uppercase tracking-wider mt-0.5 font-semibold">Words</p>
                        </div>
                        <div className="w-px h-10 bg-gray-200" />
                        <div>
                            <p className="text-3xl font-black text-gray-900">{lessons ? lessons.reduce((s, l) => s + l.grammarPoints.length, 0) : '—'}</p>
                            <p className="text-blue-500 text-[11px] uppercase tracking-wider mt-0.5 font-semibold">Grammar</p>
                        </div>
                    </div>
                    <Link href="/ai-chat" className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-bold px-6 py-3 rounded-xl transition shadow-lg text-sm animate-fade-in-up anim-delay-500 btn-pulse-blue">
                        🤖 Practice with AI Tutor
                    </Link>
                </div>
            </div>

            {/* ── Chapter grid ── */}
            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="mb-8">
                    <h2 className="text-2xl font-black text-gray-900">Course Chapters</h2>
                    <p className="text-gray-400 text-sm mt-1">{totalChapters} lessons • elementary level</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {chapters.map((lesson, i) => (
                        <Link
                            key={lesson._id}
                            href={`/lesson/${hskLevel}/${lesson.lessonNumber}`}
                            style={{ animationDelay: `${0.1 + i * 0.04}s` }}
                            className="group relative bg-white rounded-2xl p-5 border-2 border-gray-100 shadow-sm hover:border-blue-400 hover:shadow-md hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col animate-fade-in-up"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <span className="text-4xl font-black text-blue-100 group-hover:text-blue-300 transition-colors leading-none">
                                    {String(lesson.lessonNumber).padStart(2, '0')}
                                </span>
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                            </div>
                            {lesson.lines && lesson.lines.length > 0 && (
                                <>
                                    <p className="text-lg font-bold text-gray-900 leading-snug mb-1.5 flex-1">{lesson.lines[0].chinese}</p>
                                    <p className="text-xs text-gray-400 leading-relaxed">{lesson.lines[0].translation}</p>
                                </>
                            )}
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-indigo-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
