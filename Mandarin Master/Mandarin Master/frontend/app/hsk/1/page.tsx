'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { lessonsAPI, Lesson } from '@/lib/api';

export default function HSK1Page() {
  const hskLevel = 1;
  const totalChapters = 15;

  const [lessons, setLessons] = useState<Lesson[] | undefined>(undefined);
  useEffect(() => {
    lessonsAPI.getLessonsByHSK(hskLevel).then(setLessons).catch(() => { });
  }, []);

  // HSK 1 Chapter titles
  const hsk1Chapters = [
    { chinese: '你好！', pinyin: 'Nǐ hǎo!', translation: 'Hello!' },
    { chinese: '你好吗？', pinyin: 'Nǐ hǎo ma?', translation: 'How are you?' },
    { chinese: '谢谢你。', pinyin: 'Xièxie nǐ.', translation: 'Thank you.' },
    { chinese: '她是我的汉语老师。', pinyin: 'Tā shì wǒ de Hànyǔ lǎoshī.', translation: 'She is my Chinese teacher.' },
    { chinese: '她女儿今年二十岁。', pinyin: 'Tā nǚ\'er jīnnián èrshí suì.', translation: 'Her daughter is 20 years old this year.' },
    { chinese: '我会说汉语。', pinyin: 'Wǒ huì shuō Hànyǔ.', translation: 'I can speak Chinese.' },
    { chinese: '今天几号？', pinyin: 'Jīntiān jǐ hào?', translation: 'What\'s the date today?' },
    { chinese: '我想喝茶。', pinyin: 'Wǒ xiǎng hē chá.', translation: 'I want to drink tea.' },
    { chinese: '你儿子在哪儿工作？', pinyin: 'Nǐ érzi zài nǎr gōngzuò?', translation: 'Where does your son work?' },
    { chinese: '我能坐这儿吗？', pinyin: 'Wǒ néng zuò zhèr ma?', translation: 'May I sit here?' },
    { chinese: '现在几点？', pinyin: 'Xiànzài jǐ diǎn?', translation: 'What time is it now?' },
    { chinese: '明天天气怎么样？', pinyin: 'Míngtiān tiānqì zěnmeyàng?', translation: 'How is the weather tomorrow?' },
    { chinese: '他在学做中国菜呢。', pinyin: 'Tā zài xué zuò Zhōngguó cài ne.', translation: 'He is learning to cook Chinese food.' },
    { chinese: '她买了不少衣服。', pinyin: 'Tā mǎile bùshǎo yīfu.', translation: 'She bought quite a lot of clothes.' },
    { chinese: '我是坐飞机来的。', pinyin: 'Wǒ shì zuò fēijī lái de.', translation: 'I came by plane.' },
  ];

  // Create static chapter list as fallback
  const chapters = lessons && lessons.length > 0
    ? lessons
    : hsk1Chapters.map((chapter, i) => ({
      _id: `placeholder-${i + 1}`,
      lessonNumber: i + 1,
      hskLevel: hskLevel,
      title: `Chapter ${i + 1}`,
      lines: [{ chinese: chapter.chinese, pinyin: chapter.pinyin, translation: chapter.translation, words: [] }],
      grammarPoints: [],
    }));

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Hero ── */}
      <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #d1fae5 100%)' }}>
        {/* Decorative Chinese numeral */}
        <div className="absolute right-[-20px] top-1/2 -translate-y-1/2 text-[22rem] font-black leading-none pointer-events-none select-none animate-float-char" style={{ color: 'rgba(16,185,129,0.09)', fontFamily: 'serif' }}>一</div>
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-300" />

        <div className="relative max-w-3xl mx-auto px-6 py-16 flex flex-col items-center text-center">
          <Link href="/lessons" className="inline-flex items-center gap-1.5 text-emerald-600 hover:text-emerald-800 text-sm mb-8 transition-colors group font-medium animate-fade-in-up">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
            All Levels
          </Link>
          <div className="flex flex-wrap gap-2 justify-center mb-5 animate-fade-in-up anim-delay-100">
            <span className="px-3 py-1 rounded-full bg-emerald-500 text-white text-[11px] font-bold tracking-widest uppercase">Beginner</span>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-medium">HSK Standard Course</span>
          </div>
          <h1 className="text-6xl sm:text-7xl font-black tracking-tight leading-[0.9] mb-5 text-gray-900 animate-fade-in-up anim-delay-200">
            HSK<br /><span className="text-emerald-500">Level 1</span>
          </h1>
          <p className="text-gray-500 text-[15px] max-w-lg leading-relaxed mb-8 animate-fade-in-up anim-delay-300">
            Master the fundamentals of Mandarin Chinese with basic greetings, everyday expressions, and simple conversations.
          </p>
          <div className="flex items-center justify-center gap-7 mb-9 animate-fade-in-up anim-delay-400">
            <div>
              <p className="text-3xl font-black text-gray-900">{totalChapters}</p>
              <p className="text-emerald-500 text-[11px] uppercase tracking-wider mt-0.5 font-semibold">Lessons</p>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div>
              <p className="text-3xl font-black text-gray-900">150</p>
              <p className="text-emerald-500 text-[11px] uppercase tracking-wider mt-0.5 font-semibold">Words</p>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div>
              <p className="text-3xl font-black text-gray-900">{lessons ? lessons.reduce((s, l) => s + l.grammarPoints.length, 0) : '—'}</p>
              <p className="text-emerald-500 text-[11px] uppercase tracking-wider mt-0.5 font-semibold">Grammar</p>
            </div>
          </div>
          <Link href="/ai-chat" className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl transition shadow-lg text-sm animate-fade-in-up anim-delay-500 btn-pulse-emerald">
            🤖 Practice with AI Tutor
          </Link>
        </div>
      </div>

      {/* ── Chapter grid ── */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-black text-gray-900">Course Chapters</h2>
          <p className="text-gray-400 text-sm mt-1">{totalChapters} lessons • beginner level</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {chapters.map((lesson, i) => (
            <Link
              key={lesson._id}
              href={`/lesson/${hskLevel}/${lesson.lessonNumber}`}
              style={{ animationDelay: `${0.1 + i * 0.04}s` }}
              className="group relative bg-white rounded-2xl p-5 border-2 border-gray-100 shadow-sm hover:border-emerald-400 hover:shadow-md hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col animate-fade-in-up"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-4xl font-black text-emerald-100 group-hover:text-emerald-200 transition-colors leading-none">
                  {String(lesson.lessonNumber).padStart(2, '0')}
                </span>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-300 group-hover:text-emerald-500 group-hover:translate-x-0.5 transition-all mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </div>
              {lesson.lines && lesson.lines.length > 0 && (
                <>
                  <p className="text-lg font-bold text-gray-900 leading-snug mb-1.5 flex-1">{lesson.lines[0].chinese}</p>
                  <p className="text-xs text-gray-400 leading-relaxed">{lesson.lines[0].translation}</p>
                </>
              )}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
