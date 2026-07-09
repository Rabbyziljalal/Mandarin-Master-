"use client";
import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
    const hskLevels = [
        {
            level: 1, num: '一', title: 'HSK 1', badge: 'Beginner',
            desc: 'Essential phrases & everyday greetings to start your journey.',
            color: '#E8513A', lightColor: '#FFF4F2', borderColor: '#FCCFC8',
        },
        {
            level: 2, num: '二', title: 'HSK 2', badge: 'Elementary',
            desc: 'Conversational basics and simple daily topics.',
            color: '#C0841A', lightColor: '#FFF8EC', borderColor: '#F5DFA0',
        },
        {
            level: 3, num: '三', title: 'HSK 3', badge: 'Intermediate',
            desc: 'Complex situations and rich cultural contexts.',
            color: '#2E7D5E', lightColor: '#F0FAF5', borderColor: '#A8DCC4',
        },
        {
            level: 4, num: '四', title: 'HSK 4', badge: 'Advanced',
            desc: 'Professional fluency and nuanced discussion.',
            color: '#4A3580', lightColor: '#F4F1FF', borderColor: '#C4B8F0',
        },
    ];

    return (
        <div className="min-h-screen" style={{ background: '#FEF8EE', fontFamily: 'var(--font-poppins)' }}>

            {/* ─────────────────────────────────────────────────────────────────
          HERO
      ───────────────────────────────────────────────────────────────── */}
            <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1A0A00 0%, #3B1002 40%, #6B1A0A 70%, #8B2500 100%)', minHeight: '92vh' }}>

                {/* Traditional lattice SVG pattern overlay */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="lattice" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M0 10h40M0 20h40M0 30h40M10 0v40M20 0v40M30 0v40" stroke="#F5D78E" strokeWidth="0.6" fill="none" />
                            <rect x="5" y="5" width="10" height="10" fill="none" stroke="#F5D78E" strokeWidth="0.4" />
                            <rect x="25" y="5" width="10" height="10" fill="none" stroke="#F5D78E" strokeWidth="0.4" />
                            <rect x="5" y="25" width="10" height="10" fill="none" stroke="#F5D78E" strokeWidth="0.4" />
                            <rect x="25" y="25" width="10" height="10" fill="none" stroke="#F5D78E" strokeWidth="0.4" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#lattice)" />
                </svg>

                {/* Large decorative Chinese character: 學 (learn) */}
                <div className="absolute right-[-60px] top-1/2 -translate-y-1/2 text-[32rem] font-black leading-none pointer-events-none select-none" style={{ color: 'rgba(245, 215, 142, 0.04)', fontFamily: 'serif' }}>學</div>

                {/* Gold top border line */}
                <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, #F5D78E, #D4AF37, transparent)' }} />

                {/* Content */}
                <div className="relative max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-12 py-20 lg:py-0" style={{ minHeight: '92vh' }}>

                    {/* LEFT */}
                    <div className="flex-1 text-white lg:py-24">
                        {/* Red seal stamp decoration */}
                        <div className="inline-flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 rounded flex items-center justify-center text-sm font-black" style={{ background: '#C0392B', border: '2px solid #E8513A', color: '#FFF', fontFamily: 'serif' }}>印</div>
                            <span className="text-sm tracking-[0.3em] uppercase font-semibold" style={{ color: '#D4AF37' }}>Mandarin Master</span>
                        </div>

                        <h1 className="font-black leading-[1.05] mb-6" style={{ fontSize: 'clamp(2.8rem, 5vw, 4.8rem)', color: '#FEF3D0' }}>
                            Master the Language<br />
                            <span style={{ color: '#F5A623', WebkitTextStroke: '0px' }}>of a Civilization</span>
                        </h1>

                        <p className="text-base leading-relaxed mb-8 max-w-md" style={{ color: 'rgba(254,243,208,0.65)' }}>
                            Journey through 5,000 years of Chinese language with AI-powered guidance.
                            From 你好 to mastery — every step structured, personalized, beautiful.
                        </p>

                        {/* Stats row */}
                        <div className="flex gap-8 mb-10">
                            {[['HSK 1–4', 'Levels'], ['1,200+', 'Words'], ['60', 'Lessons']].map(([val, label]) => (
                                <div key={label}>
                                    <p className="text-2xl font-black" style={{ color: '#F5D78E' }}>{val}</p>
                                    <p className="text-xs tracking-widest uppercase mt-0.5" style={{ color: 'rgba(254,243,208,0.5)' }}>{label}</p>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <Link href="/register" className="inline-flex items-center gap-2 px-7 py-3.5 font-bold text-sm rounded-lg transition-all hover:scale-105 hover:shadow-2xl" style={{ background: 'linear-gradient(135deg, #C0392B, #E8513A)', color: '#FFF', boxShadow: '0 4px 20px rgba(192,57,43,0.5)' }}>
                                开始学习 — Begin Learning
                            </Link>
                            <Link href="/lessons" className="inline-flex items-center gap-2 px-7 py-3.5 font-bold text-sm rounded-lg transition-all hover:bg-white/10" style={{ border: '1.5px solid rgba(245,215,142,0.5)', color: '#F5D78E' }}>
                                浏览课程 — Explore Lessons
                            </Link>
                        </div>

                        {/* Decorative divider */}
                        <div className="mt-12 flex items-center gap-4">
                            <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.4))' }} />
                            <span className="text-xl" style={{ color: 'rgba(212,175,55,0.4)' }}>✦</span>
                        </div>
                    </div>

                    {/* RIGHT: HSK Cards */}
                    <div className="flex-1 grid grid-cols-2 gap-4 w-full max-w-[480px]">
                        {hskLevels.map(hsk => (
                            <Link key={hsk.level} href={`/hsk/${hsk.level}`}>
                                <div className="group relative rounded-2xl p-5 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-hidden" style={{ background: 'rgba(30,10,0,0.6)', border: '1px solid rgba(212,175,55,0.2)', backdropFilter: 'blur(12px)' }}>
                                    {/* hover glow */}
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" style={{ background: `radial-gradient(circle at 50% 0%, ${hsk.color}22, transparent 70%)` }} />
                                    {/* Level badge */}
                                    <div className="text-[3rem] font-black leading-none mb-3 font-serif" style={{ color: hsk.color, fontFamily: 'serif', opacity: 0.9 }}>{hsk.num}</div>
                                    <div className="inline-block px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase mb-1.5" style={{ background: `${hsk.color}22`, color: hsk.color }}>
                                        {hsk.badge}
                                    </div>
                                    <h3 className="text-white font-black text-lg mb-1">{hsk.title}</h3>
                                    <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>{hsk.desc}</p>
                                    {/* arrow */}
                                    <div className="mt-3 flex justify-end">
                                        <span className="text-xs font-bold opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 duration-300" style={{ color: hsk.color }}>进入 →</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Wave footer divider */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ display: 'block', width: '100%' }}>
                        <path d="M0 30 C240 60 480 0 720 30 C960 60 1200 0 1440 30 L1440 60 L0 60 Z" fill="#FEF8EE" />
                    </svg>
                </div>
            </section>


            {/* ─────────────────────────────────────────────────────────────────
          WHY MANDARIN MASTER — ink wash cards
      ───────────────────────────────────────────────────────────────── */}
            <section className="py-20 px-6" style={{ background: '#FEF8EE' }}>
                <div className="max-w-5xl mx-auto">
                    {/* Section heading with brush-line decoration */}
                    <div className="text-center mb-14">
                        <p className="text-xs tracking-[0.4em] uppercase font-semibold mb-2" style={{ color: '#C0392B' }}>为什么选择我们</p>
                        <h2 className="text-4xl font-black" style={{ color: '#1A0A00' }}>Why Mandarin Master?</h2>
                        <div className="flex items-center justify-center gap-3 mt-4">
                            <div className="h-px w-20" style={{ background: 'linear-gradient(90deg, transparent, #D4AF37)' }} />
                            <span style={{ color: '#D4AF37' }}>◆</span>
                            <div className="h-px w-20" style={{ background: 'linear-gradient(90deg, #D4AF37, transparent)' }} />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                hanzi: '智', label: 'AI-Powered Intelligence',
                                desc: 'Adaptive AI understands your pace, corrects pronunciation in real-time, and builds a curriculum just for you.',
                                color: '#C0392B',
                            },
                            {
                                hanzi: '序', label: 'Structured Curriculum',
                                desc: 'Follow the official HSK 1–4 syllabus with carefully crafted dialogues, vocabulary drills, and grammar breakdowns.',
                                color: '#C0841A',
                            },
                            {
                                hanzi: '进', label: 'Track Your Progress',
                                desc: 'Visualize mastery across all skills — reading, writing, listening, and speaking — with elegant progress dashboards.',
                                color: '#2E7D5E',
                            },
                        ].map(feat => (
                            <div key={feat.hanzi} className="group rounded-2xl p-7 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden" style={{ background: '#FFFDF5', border: '1px solid #EDE0C4' }}>
                                {/* Watermark */}
                                <div className="absolute right-3 bottom-2 text-[5rem] font-black leading-none pointer-events-none select-none opacity-[0.04]" style={{ color: feat.color, fontFamily: 'serif' }}>{feat.hanzi}</div>
                                {/* Main character */}
                                <div className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center text-3xl font-black font-serif" style={{ background: `${feat.color}15`, color: feat.color, border: `1.5px solid ${feat.color}30` }}>{feat.hanzi}</div>
                                <h3 className="font-black text-base mb-2" style={{ color: '#1A0A00' }}>{feat.label}</h3>
                                <p className="text-sm leading-relaxed" style={{ color: '#7A6050' }}>{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* ─────────────────────────────────────────────────────────────────
          LEARNING HUB — dark jade with floating feature cards
      ───────────────────────────────────────────────────────────────── */}
            <section className="py-20 px-6" style={{ background: '#FEF8EE' }}>
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-12">
                        <p className="text-xs tracking-[0.4em] uppercase font-semibold mb-2" style={{ color: '#C0392B' }}>你的学习中心</p>
                        <h2 className="text-4xl font-black" style={{ color: '#1A0A00' }}>Your Learning Hub.</h2>
                        <div className="flex items-center justify-center gap-3 mt-4">
                            <div className="h-px w-20" style={{ background: 'linear-gradient(90deg, transparent, #D4AF37)' }} />
                            <span style={{ color: '#D4AF37' }}>◆</span>
                            <div className="h-px w-20" style={{ background: 'linear-gradient(90deg, #D4AF37, transparent)' }} />
                        </div>
                    </div>

                    <div className="rounded-3xl overflow-hidden relative" style={{ background: 'linear-gradient(135deg, #0D4A3A 0%, #0D6B50 40%, #1A8A60 100%)', minHeight: '380px' }}>
                        {/* lattice overlay */}
                        <svg className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <pattern id="lattice2" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                                    <path d="M0 10h40M0 20h40M0 30h40M10 0v40M20 0v40M30 0v40" stroke="#A8E6C8" strokeWidth="0.6" fill="none" />
                                </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#lattice2)" />
                        </svg>
                        <span className="absolute bottom-5 right-8 text-white/10 text-4xl select-none pointer-events-none">✦</span>

                        <div className="relative grid grid-cols-3 gap-6 items-center p-10" style={{ minHeight: '380px' }}>
                            {/* Column 1 */}
                            <div className="space-y-6 mt-8">
                                <div className="bg-white/95 rounded-2xl p-4 text-center shadow-xl">
                                    <div className="text-2xl mb-2">🎙️</div>
                                    <p className="text-xs font-bold text-gray-700 leading-snug">Real-time<br />Pronunciation AI</p>
                                </div>
                                <div className="bg-white/95 rounded-2xl p-4 text-center shadow-xl">
                                    <div className="text-2xl mb-2">🤖</div>
                                    <p className="text-xs font-bold text-gray-700 leading-snug">AI Tutor<br />Feedback</p>
                                </div>
                            </div>

                            {/* Center circle */}
                            <div className="flex items-center justify-center py-4">
                                <div className="relative flex items-center justify-center">
                                    <div className="absolute w-60 h-60 rounded-full" style={{ border: '1px solid rgba(255,255,255,0.1)' }} />
                                    <div className="absolute w-48 h-48 rounded-full" style={{ border: '1px solid rgba(255,255,255,0.15)' }} />
                                    <div className="absolute w-36 h-36 rounded-full" style={{ border: '1px solid rgba(255,255,255,0.2)' }} />
                                    <Link href="/lessons">
                                        <div className="w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center shadow-2xl z-10 cursor-pointer hover:scale-105 transition-transform">
                                            <span className="text-2xl font-black font-serif" style={{ color: '#0D6B50' }}>学</span>
                                            <p className="text-xs font-bold text-center text-gray-700 leading-tight mt-1">Begin<br />Lesson</p>
                                        </div>
                                    </Link>
                                </div>
                            </div>

                            {/* Column 3 */}
                            <div className="space-y-6 mt-8">
                                <div className="bg-white/95 rounded-2xl p-4 text-center shadow-xl">
                                    <div className="text-2xl mb-2">🗂️</div>
                                    <p className="text-xs font-bold text-gray-700 leading-snug">AI Flashcard<br />Characters</p>
                                </div>
                                <div className="bg-white/95 rounded-2xl p-4 text-center shadow-xl">
                                    <div className="text-2xl mb-2">✏️</div>
                                    <p className="text-xs font-bold text-gray-700 leading-snug">Grammar<br />Checker</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* ─────────────────────────────────────────────────────────────────
          CTA banner
      ───────────────────────────────────────────────────────────────── */}
            <section className="py-16 px-6 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1A0A00 0%, #3B1002 60%, #6B1A0A 100%)' }}>
                <svg className="absolute inset-0 w-full h-full opacity-[0.05] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="lattice3" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M0 10h40M0 20h40M0 30h40M10 0v40M20 0v40M30 0v40" stroke="#F5D78E" strokeWidth="0.6" fill="none" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#lattice3)" />
                </svg>
                <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }} />
                <div className="relative max-w-3xl mx-auto text-center">
                    <p className="text-4xl mb-2" style={{ color: 'rgba(245,215,142,0.15)', fontFamily: 'serif', fontSize: '5rem', lineHeight: 1, position: 'absolute', top: '-40px', left: '50%', transform: 'translateX(-50%)' }}>龙</p>
                    <p className="text-xs tracking-[0.4em] uppercase font-semibold mb-3 relative" style={{ color: '#D4AF37' }}>开始你的旅程</p>
                    <h2 className="text-3xl font-black mb-4 relative" style={{ color: '#FEF3D0' }}>Ready to Begin Your Journey?</h2>
                    <p className="mb-8 text-sm relative" style={{ color: 'rgba(254,243,208,0.55)' }}>Join thousands of learners mastering Mandarin with AI. Start free today.</p>
                    <div className="flex flex-wrap gap-4 justify-center relative">
                        <Link href="/register" className="px-8 py-3.5 font-bold rounded-lg text-sm transition-all hover:scale-105" style={{ background: 'linear-gradient(135deg, #C0392B, #E8513A)', color: '#FFF', boxShadow: '0 4px 20px rgba(192,57,43,0.5)' }}>
                            开始 — Start Free
                        </Link>
                        <Link href="/ai-chat" className="px-8 py-3.5 font-bold rounded-lg text-sm transition-all hover:bg-white/10" style={{ border: '1.5px solid rgba(245,215,142,0.4)', color: '#F5D78E' }}>
                            Try AI Tutor
                        </Link>
                    </div>
                </div>
            </section>


        </div>
    );
}
