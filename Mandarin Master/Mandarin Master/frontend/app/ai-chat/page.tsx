'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  id: number;
}

interface SavedChat {
  id: string;
  title: string;
  messages: Message[];
  savedAt: string;
}

export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: 'Hello! 你好! I\'m your AI Chinese tutor powered by Mandarin Master. Ask me anything about Chinese language, grammar, vocabulary, or culture!',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState<'english' | 'chinese'>('english');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [messageCounter, setMessageCounter] = useState(2);
  const [savedChats, setSavedChats] = useState<SavedChat[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [saveMsg, setSaveMsg] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load saved chats from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('mm_saved_chats');
      if (stored) setSavedChats(JSON.parse(stored));
    } catch { }
  }, []);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const persistChats = (chats: SavedChat[]) => {
    setSavedChats(chats);
    localStorage.setItem('mm_saved_chats', JSON.stringify(chats));
  };

  const saveCurrentChat = () => {
    const userMessages = messages.filter(m => m.role === 'user');
    const title = userMessages.length > 0
      ? userMessages[0].content.slice(0, 40) + (userMessages[0].content.length > 40 ? '...' : '')
      : 'Untitled Chat';

    if (currentChatId) {
      // Update existing
      const updated = savedChats.map(c =>
        c.id === currentChatId ? { ...c, messages, savedAt: new Date().toLocaleString() } : c
      );
      persistChats(updated);
    } else {
      const newChat: SavedChat = {
        id: Date.now().toString(),
        title,
        messages,
        savedAt: new Date().toLocaleString(),
      };
      setCurrentChatId(newChat.id);
      persistChats([newChat, ...savedChats]);
    }
    setSaveMsg('Saved!');
    setTimeout(() => setSaveMsg(''), 2000);
  };

  const loadChat = (chat: SavedChat) => {
    setMessages(chat.messages);
    setCurrentChatId(chat.id);
    setMessageCounter(Date.now());
  };

  const deleteChat = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = savedChats.filter(c => c.id !== id);
    persistChats(updated);
    if (currentChatId === id) {
      setCurrentChatId(null);
    }
  };

  const startNewChat = () => {
    setMessages([{
      id: Date.now(),
      role: 'assistant',
      content: 'Hello! 你好! I\'m your AI Chinese tutor. Ask me anything!',
    }]);
    setMessageCounter(Date.now() + 1);
    setCurrentChatId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedInput = input.trim();

    if (!trimmedInput || isLoading) {
      return;
    }

    // Add user message immediately
    const userMessage: Message = {
      id: messageCounter,
      role: 'user',
      content: trimmedInput
    };

    setMessages(prev => [...prev, userMessage]);
    setMessageCounter(prev => prev + 1);
    setInput('');
    setIsLoading(true);

    try {
      const languagePrompt = language === 'chinese'
        ? ' Please respond in Chinese (Simplified) with pinyin.'
        : ' Please respond in English.';

      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
      const response = await fetch(`${apiBase}/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          message: trimmedInput + languagePrompt,
        }),
      });

      const data = await response.json();

      const assistantMessage: Message = {
        id: messageCounter + 1,
        role: 'assistant',
        content: data.response || data.error || 'No response received',
      };

      setMessages(prev => [...prev, assistantMessage]);
      setMessageCounter(prev => prev + 1);
    } catch (error) {
      const errorMessage: Message = {
        id: messageCounter + 1,
        role: 'assistant',
        content: 'Sorry, I couldn\'t connect to the AI service. Please try again.',
      };
      setMessages(prev => [...prev, errorMessage]);
      setMessageCounter(prev => prev + 1);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div
        className={`${isSidebarOpen ? 'w-64' : 'w-0'
          } bg-gray-900 text-white transition-all duration-300 overflow-hidden flex flex-col`}
      >
        <div className="p-3">
          <button
            onClick={() => {
              startNewChat();
            }}
            className="w-full bg-gray-800 hover:bg-gray-700 text-white px-4 py-3 rounded-lg flex items-center gap-3 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Chat
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {savedChats.length === 0 ? (
            <p className="text-gray-500 text-xs text-center mt-8 px-4">No saved chats yet.<br />Save a conversation to see it here.</p>
          ) : (
            <div className="px-2 py-2 space-y-1">
              {savedChats.map(chat => (
                <div
                  key={chat.id}
                  onClick={() => loadChat(chat)}
                  className={`group flex items-start justify-between gap-1 px-3 py-2 rounded-lg cursor-pointer transition-all ${currentChatId === chat.id ? 'bg-gray-700' : 'hover:bg-gray-800'
                    }`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-white truncate">{chat.title}</p>
                    <p className="text-xs text-gray-500 truncate">{chat.savedAt}</p>
                  </div>
                  <button
                    onClick={(e) => deleteChat(chat.id, e)}
                    className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 transition p-0.5 flex-shrink-0"
                    title="Delete"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="p-4 border-t border-gray-700">
          <div className="text-sm text-gray-400">Mandarin Master</div>
          <div className="text-xs text-gray-500">AI Chinese Tutor</div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-gray-600 hover:text-primary"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="flex items-center gap-3">
              <Image src="/images/ai-robot.png" alt="AI" width={40} height={40} className="rounded-xl" />
              <div>
                <h1 className="text-2xl font-bold text-primary">AI Chinese Tutor</h1>
                <p className="text-sm text-gray-500">Powered by Mandarin Master</p>
              </div>
            </div>
          </div>

          {/* Save + Language + Home */}
          <div className="flex items-center gap-4">
            <button
              onClick={saveCurrentChat}
              className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary-dark transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
              {saveMsg || 'Save Chat'}
            </button>
            <div className="flex items-center gap-2 bg-gray-100 rounded-full p-1">
              <button
                onClick={() => setLanguage('english')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${language === 'english'
                  ? 'bg-primary text-white'
                  : 'text-gray-600 hover:bg-gray-200'
                  }`}
              >
                🇬🇧 English
              </button>
              <button
                onClick={() => setLanguage('chinese')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${language === 'chinese'
                  ? 'bg-primary text-white'
                  : 'text-gray-600 hover:bg-gray-200'
                  }`}
              >
                🇨🇳 Chinese
              </button>
            </div>
            <Link href="/" className="text-primary hover:text-primary-dark font-medium">
              Home
            </Link>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6" style={{ backgroundColor: '#f9fafb' }}>
          <div className="max-w-4xl mx-auto space-y-6">

            {messages.map((message) => {
              return (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  style={{ marginBottom: '20px', display: 'flex' }}
                >
                  <div
                    className={`max-w-[70%] rounded-2xl px-6 py-4 ${message.role === 'user'
                      ? 'bg-primary text-white'
                      : 'bg-white text-gray-800 shadow-md border border-gray-200'
                      }`}
                    style={{
                      display: 'block',
                      padding: '16px 24px',
                      borderRadius: '16px',
                      backgroundColor: message.role === 'user' ? '#14b8a6' : 'white',
                      color: message.role === 'user' ? 'white' : '#1f2937',
                      border: message.role === 'assistant' ? '1px solid #e5e7eb' : 'none',
                      boxShadow: message.role === 'assistant' ? '0 4px 6px rgba(0,0,0,0.1)' : 'none'
                    }}
                  >
                    {message.role === 'assistant' && (
                      <div className="flex items-center gap-2 mb-2">
                        <Image src="/images/ai-robot.png" alt="AI" width={28} height={28} className="rounded-lg" />
                        <span className="font-semibold text-primary text-sm">AI Tutor</span>
                      </div>
                    )}
                    <p className="whitespace-pre-wrap leading-relaxed" style={{ margin: 0 }}>
                      {message.content}
                    </p>
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white rounded-2xl px-6 py-4 shadow-md border border-gray-200">
                  <div className="flex items-center gap-2">
                    <Image src="/images/ai-robot.png" alt="AI" width={28} height={28} className="rounded-lg" />
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce"></span>
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div ref={messagesEndRef} />
        <div className="bg-white border-t border-gray-200 px-4 py-4">
          <div className="max-w-4xl mx-auto">
            <form onSubmit={handleSubmit} className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask me anything about Chinese in ${language === 'chinese' ? 'Chinese' : 'English'}...`}
                className="flex-1 px-6 py-4 rounded-full border-2 border-gray-300 focus:border-primary focus:outline-none text-lg"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading}
                className="bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-dark transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 spinner"></div>
                    Thinking...
                  </>
                ) : (
                  <>
                    Send
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </>
                )}
              </button>
            </form>

            {/* Quick Suggestions */}
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setInput('How do I say "thank you" in Chinese?')}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-all"
                disabled={isLoading}
              >
                💬 How to say "thank you"
              </button>
              <button
                type="button"
                onClick={() => setInput('Explain Chinese tones to me')}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-all"
                disabled={isLoading}
              >
                🎵 Explain tones
              </button>
              <button
                type="button"
                onClick={() => setInput('What is the difference between 的, 地, and 得?')}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-all"
                disabled={isLoading}
              >
                📚 Grammar question
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
