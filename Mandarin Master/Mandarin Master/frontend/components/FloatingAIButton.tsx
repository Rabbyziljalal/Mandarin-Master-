'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export default function FloatingAIButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: '你好! I\'m your AI Chinese tutor powered by Mandarin Master. Ask me anything about Chinese, HSK, grammar, vocabulary, or this platform!' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleAsk = async () => {
    if (!question.trim() || isLoading) return;
    const userMsg = question.trim();
    setQuestion('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
      const res = await fetch(`${apiBase}/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.response || 'Sorry, no response received.' }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I couldn\'t connect to the AI service. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 flex items-center gap-2.5 bg-white border-2 border-red-500 hover:border-red-600 text-red-600 hover:text-red-700 px-5 py-3 rounded-full shadow-xl z-50 transition-all hover:scale-105 active:scale-95 hover:shadow-2xl"
        aria-label="AI Help Bot"
        title="Ask AI Tutor"
      >
        <span className="text-xl leading-none">
          <Image src="/images/ai-robot.png" alt="AI" width={28} height={28} className="rounded-lg" />
        </span>
        <span className="font-semibold text-sm whitespace-nowrap">Hey, need help?</span>
      </button>

      {/* Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[480px] max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl z-50 flex flex-col border border-red-200" style={{ height: '620px' }}>
          {/* Header */}
          <div className="bg-red-600 text-white px-4 py-3 rounded-t-2xl flex justify-between items-center flex-shrink-0">
            <div className="flex items-center gap-2">
              <Image src="/images/ai-robot.png" alt="AI" width={36} height={36} className="rounded-xl" />
              <div>
                <p className="font-semibold text-sm">AI Chinese Tutor</p>
                <p className="text-red-200 text-xs">Powered by Mandarin Master</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMessages([{ role: 'assistant', content: '你好! New conversation started. Ask me anything!' }])}
                className="text-red-200 hover:text-white text-xs px-2 py-1 rounded border border-red-400 hover:border-white transition"
                title="New chat"
              >New</button>
              <button onClick={() => setIsOpen(false)} className="hover:bg-red-700 rounded p-1 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${msg.role === 'user'
                  ? 'bg-red-600 text-white rounded-tr-sm'
                  : 'bg-gray-100 text-gray-800 rounded-tl-sm'
                  }`}>
                  {msg.role === 'assistant' && (
                    <span className="flex items-center gap-1 mb-1">
                      <Image src="/images/ai-robot.png" alt="AI" width={16} height={16} className="rounded" />
                      <span className="text-xs font-bold text-red-500">AI Tutor</span>
                    </span>
                  )}
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-3 py-2">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 p-3 flex-shrink-0">
            <div className="flex gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleAsk()}
                placeholder="Ask about Chinese, grammar, HSK..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-red-500"
                disabled={isLoading}
              />
              <button
                onClick={handleAsk}
                disabled={!question.trim() || isLoading}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl transition disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
