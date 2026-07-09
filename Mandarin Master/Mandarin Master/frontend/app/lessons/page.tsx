'use client';

import Link from 'next/link';

const levels = [
  {
    level: 1,
    hanzi: '一',
    label: 'Beginner',
    words: 150,
    chapters: 15,
    description: 'Greetings, numbers, everyday phrases and the foundations of Mandarin.',
    accent: '#22C55E',
    accentLight: '#f0fdf4',
    path: '/hsk/1',
  },
  {
    level: 2,
    hanzi: '二',
    label: 'Elementary',
    words: 300,
    chapters: 15,
    description: 'Simple conversations, daily-life topics and expanding core vocabulary.',
    accent: '#3B82F6',
    accentLight: '#eff6ff',
    path: '/hsk/2',
  },
  {
    level: 3,
    hanzi: '三',
    label: 'Intermediate',
    words: 600,
    chapters: 20,
    description: 'Complex sentences, written expression and both personal and professional topics.',
    accent: '#A855F7',
    accentLight: '#faf5ff',
    path: '/hsk/3',
  },
  {
    level: 4,
    hanzi: '四',
    label: 'Upper-Intermediate',
    words: 1200,
    chapters: 20,
    description: 'Fluent discussion, Chinese media comprehension and nuanced grammar patterns.',
    accent: '#F97316',
    accentLight: '#fff7ed',
    path: '/hsk/4',
  },
];

export default function ExploreLessonsPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f0f14 0%, #1a1020 50%, #0f1420 100%)' }}>
        {/* Giant decorative character */}
        <div
          className="absolute inset-0 flex items-center justify-end pr-16 pointer-events-none select-none"
          aria-hidden
        >
          <span
            className="text-[26rem] font-black leading-none"
            style={{ color: 'rgba(255,255,255,0.025)', fontFamily: 'serif' }}
          >
            学
          </span>
        </div>
        {/* Thin top accent */}
        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: 'linear-gradient(90deg,#22C55E,#3B82F6,#A855F7,#F97316)' }} />

        <div className="relative max-w-5xl mx-auto px-6 py-24 flex flex-col items-center text-center">
          <span className="inline-block mb-6 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase border border-white/20 text-white/60">
            HSK Standard Course
          </span>
          <h1 className="text-5xl sm:text-7xl font-black text-white leading-none tracking-tight mb-6">
            Your path<br />
            <span style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.6)', color: 'transparent' }}>
              to fluency.
            </span>
          </h1>
          <p className="text-white/50 text-lg max-w-lg leading-relaxed mb-10">
            Four structured levels. Thousands of characters. One clear journey from first words to confident conversation.
          </p>
          <div className="flex items-center justify-center gap-10">
            {['150+', '1200+', '4'].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl font-black text-white">{stat}</p>
                <p className="text-white/40 text-xs uppercase tracking-wider mt-0.5">
                  {['Lessons', 'Vocabulary', 'Levels'][i]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Level Cards ── */}
      <div className="max-w-5xl mx-auto px-6 py-20">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px flex-1 bg-gray-100" />
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-gray-400">Choose Your Level</span>
          <div className="h-px flex-1 bg-gray-100" />
        </div>

        {/* Path layout — vertical connector line */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[27px] top-10 bottom-10 w-px bg-gray-100 hidden sm:block" aria-hidden />

          <div className="space-y-6">
            {levels.map((l, idx) => (
              <Link
                key={l.level}
                href={l.path}
                className="group flex items-stretch gap-6 animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.12}s` }}
              >
                {/* Step indicator */}
                <div className="hidden sm:flex flex-col items-center flex-shrink-0">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl text-white flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: l.accent }}
                  >
                    {l.level}
                  </div>
                </div>

                {/* Card body */}
                <div
                  className="flex-1 relative overflow-hidden rounded-3xl border-2 border-transparent group-hover:border-opacity-100 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-xl"
                  style={{
                    background: l.accentLight,
                    borderColor: l.accent,
                  }}
                >
                  {/* Large ghost hanzi */}
                  <div
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[9rem] font-black leading-none pointer-events-none select-none transition-transform duration-500 group-hover:scale-110"
                    style={{ color: l.accent + '14', fontFamily: 'serif' }}
                    aria-hidden
                  >
                    {l.hanzi}
                  </div>

                  {/* Left accent bar */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-3xl" style={{ backgroundColor: l.accent }} />

                  <div className="relative px-8 py-6 flex flex-col sm:flex-row sm:items-center gap-5">
                    {/* Mobile level dot */}
                    <div
                      className="sm:hidden w-10 h-10 rounded-xl flex items-center justify-center font-black text-white text-base flex-shrink-0"
                      style={{ backgroundColor: l.accent }}
                    >
                      {l.level}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span className="text-2xl font-black text-gray-900">HSK {l.level}</span>
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-white"
                          style={{ backgroundColor: l.accent }}
                        >
                          {l.label}
                        </span>
                        <span className="text-xs text-gray-400 font-medium">{l.words} words &middot; {l.chapters} lessons</span>
                      </div>
                      <p className="text-sm text-gray-500 leading-relaxed max-w-lg">{l.description}</p>
                    </div>

                    {/* CTA */}
                    <div
                      className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white transition-all duration-300 group-hover:gap-3"
                      style={{ backgroundColor: l.accent }}
                    >
                      Start Level {l.level}
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Placement test banner */}
        <div className="mt-16 rounded-3xl border border-dashed border-gray-200 bg-gray-50 px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-bold text-gray-800 text-base mb-0.5">Not sure where to start?</p>
            <p className="text-sm text-gray-400">Take a short placement test and we&apos;ll recommend the right level for you.</p>
          </div>
          <Link
            href="/assessment"
            className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 text-white font-bold text-sm hover:bg-gray-700 transition-colors"
          >
            Take Placement Test
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* ── What you get ── */}
      <div style={{ background: 'linear-gradient(135deg, #0f0f14 0%, #1a1020 50%, #0f1420 100%)' }} className="relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: 'linear-gradient(90deg,#22C55E,#3B82F6,#A855F7,#F97316)' }} />
        <div className="max-w-5xl mx-auto px-6 py-20">
          <p className="text-center text-xs font-bold tracking-[0.25em] uppercase text-white/30 mb-3">Included in every level</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white text-center mb-16 leading-tight">
            Everything you need to<br />
            <span style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.5)', color: 'transparent' }}>actually make progress.</span>
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                  </svg>
                ),
                title: 'Structured Lessons',
                desc: 'Step-by-step chapters built around the official HSK syllabus, progressing at the perfect pace.',
                color: '#22C55E',
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: 'Practice Exercises',
                desc: 'Interactive quizzes on vocabulary, grammar, listening comprehension and Hanzi writing.',
                color: '#A855F7',
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                  </svg>
                ),
                title: 'AI Conversation Tutor',
                desc: 'Practice real conversations any time, get instant corrections and personalized feedback.',
                color: '#F97316',
              },
            ].map((f, i) => (
              <div
                key={i}
                className="rounded-2xl p-6 border border-white/5 flex flex-col gap-4 animate-fade-in-up"
                style={{ background: 'rgba(255,255,255,0.04)', animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: f.color + '22', color: f.color }}>
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1">{f.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
