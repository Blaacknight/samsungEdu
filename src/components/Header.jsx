import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, X } from 'lucide-react';
import { videos, quizList } from '../data/mockData';

export default function Header({ onSearch, onNavigate }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [focused, setFocused] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setFocused(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleInput = (val) => {
    setQuery(val);
    if (!val.trim()) { setResults([]); return; }
    const q = val.toLowerCase();
    const vids = videos.filter(v =>
      v.title.toLowerCase().includes(q) || v.subject.toLowerCase().includes(q) || v.chapter.toLowerCase().includes(q)
    ).slice(0, 4).map(v => ({ ...v, type: 'video' }));
    const quizzes = quizList.filter(qz =>
      qz.title.toLowerCase().includes(q) || qz.subject.toLowerCase().includes(q)
    ).slice(0, 2).map(qz => ({ ...qz, type: 'quiz' }));
    setResults([...vids, ...quizzes]);
  };

  const handleSelect = (item) => {
    setQuery('');
    setResults([]);
    setFocused(false);
    if (item.type === 'video') onNavigate('archive', { playVideo: item });
    if (item.type === 'quiz') onNavigate('quiz');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 h-14 flex items-center px-4 gap-4">
      {/* Brand */}
      <div className="flex items-center gap-2 min-w-[200px]">
        <span className="text-[#1428A0] font-bold text-lg tracking-tight">Samsung</span>
        <span className="text-black font-bold text-lg tracking-tight">Education</span>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-2xl relative" ref={ref}>
        <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 gap-2">
          <Search size={16} className="text-gray-400 shrink-0" />
          <input
            className="bg-transparent w-full text-sm outline-none text-gray-800 placeholder-gray-400"
            placeholder="Search videos, quizzes, topics..."
            value={query}
            onChange={e => handleInput(e.target.value)}
            onFocus={() => setFocused(true)}
          />
          {query && (
            <button onClick={() => { setQuery(''); setResults([]); }}>
              <X size={14} className="text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>

        {focused && results.length > 0 && (
          <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
            {results.map(item => (
              <button
                key={item.id}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-left border-b border-gray-50 last:border-0"
                onClick={() => handleSelect(item)}
              >
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${item.type === 'video' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                  {item.type === 'video' ? 'Video' : 'Quiz'}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.subject} • {item.chapter}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right */}
      <div className="flex items-center gap-3 ml-auto">
        <button className="relative p-2 hover:bg-gray-100 rounded-full">
          <Bell size={18} className="text-gray-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#1428A0] rounded-full"></span>
        </button>
        <div className="w-8 h-8 rounded-full bg-[#1428A0] flex items-center justify-center text-white text-xs font-bold">
          S
        </div>
      </div>
    </header>
  );
}
