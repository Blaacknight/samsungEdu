import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, FileText, Play, HelpCircle, ChevronDown, ChevronUp, Sparkles, X, Copy, Check } from 'lucide-react';
import { aiChatHistory } from '../data/mockData';

const suggestions = [
  'Explain the quadratic formula',
  'What is Newton\'s third law?',
  'How does photosynthesis work?',
  'Difference between acids and bases',
  'What are Mendel\'s laws?',
  'How to find median from grouped data?',
];

const botResponses = {
  default: (q) => ({
    text: `Great question about **"${q}"**! Here's a concise explanation:\n\nThis topic is covered in your Class 10 CBSE syllabus. The key concepts involve understanding the fundamental principles and applying them to solve problems.\n\nWould you like me to go deeper into any specific aspect, or should I find a related lecture video for you?`,
    relatedVideo: 'v1',
    relatedQuiz: 'q1',
  }),
  'quadratic': {
    text: `The **Quadratic Formula** is used to find roots of ax² + bx + c = 0:\n\n**x = (−b ± √(b²−4ac)) / 2a**\n\nWhere **b²−4ac** is the discriminant:\n• **D > 0** → Two distinct real roots\n• **D = 0** → One repeated root\n• **D < 0** → No real roots\n\n**Example:** For x² − 5x + 6 = 0: D = 25−24 = 1 > 0, roots = (5±1)/2 = **3 and 2**`,
    relatedVideo: 'v1',
    relatedQuiz: 'q1',
  },
  'newton': {
    text: `**Newton's Third Law** states: *"For every action, there is an equal and opposite reaction."*\n\n**Key points:**\n• Forces always occur in pairs (action-reaction pairs)\n• The two forces act on **different objects**\n• They are **equal in magnitude** but opposite in direction\n\n**Examples:**\n• Rocket propulsion – gas expelled downward pushes rocket upward\n• Walking – your foot pushes backward on the ground, ground pushes you forward`,
    relatedVideo: 'v2',
    relatedQuiz: 'q2',
  },
  'photosynthesis': {
    text: `**Photosynthesis** is the process by which plants make food using sunlight:\n\n**6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂**\n\n**Where it happens:** Chloroplasts (contain chlorophyll)\n\n**Phases:**\n• **Light reactions** – capture light, split water, produce ATP & NADPH\n• **Dark reactions (Calvin Cycle)** – fix CO₂ into glucose using ATP\n\n**Factors affecting rate:** Light intensity, CO₂ concentration, temperature, water availability`,
    relatedVideo: 'v4',
    relatedQuiz: 'q4',
  },
  'acids': {
    text: `**Acids vs Bases:**\n\n| Property | Acid | Base |\n|---|---|---|\n| pH | < 7 | > 7 |\n| Taste | Sour | Bitter |\n| Litmus | Turns red | Turns blue |\n| H⁺ ions | Releases | Absorbs |\n\n**Neutralization:** Acid + Base → Salt + Water\nHCl + NaOH → NaCl + H₂O\n\n**Common examples:**\n• Acids: HCl, H₂SO₄, vinegar (acetic acid)\n• Bases: NaOH, Ca(OH)₂, ammonia solution`,
    relatedVideo: 'v3',
    relatedQuiz: 'q3',
  },
};

function getResponse(query) {
  const q = query.toLowerCase();
  if (q.includes('quadratic') || q.includes('formula') || q.includes('discriminant')) return botResponses['quadratic'];
  if (q.includes('newton') || q.includes('third law') || q.includes('action') || q.includes('reaction')) return botResponses['newton'];
  if (q.includes('photosynthesis') || q.includes('plant') || q.includes('chlorophyll')) return botResponses['photosynthesis'];
  if (q.includes('acid') || q.includes('base') || q.includes('ph') || q.includes('salt')) return botResponses['acids'];
  return botResponses.default(query);
}

function renderMarkdown(text) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    // Bold
    line = line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    // Italic
    line = line.replace(/\*(.+?)\*/g, '<em>$1</em>');
    // Table row
    if (line.startsWith('|')) {
      return null; // handled separately
    }
    // Bullet
    if (line.startsWith('• ')) {
      return <li key={i} className="ml-4 list-disc text-gray-700 text-sm" dangerouslySetInnerHTML={{ __html: line.slice(2) }} />;
    }
    if (line.trim() === '') return <br key={i} />;
    return <p key={i} className="text-sm text-gray-800 leading-relaxed" dangerouslySetInnerHTML={{ __html: line }} />;
  });
}

function Message({ msg, onFindVideo, onGoQuiz }) {
  const [copied, setCopied] = useState(false);

  const copyText = () => {
    navigator.clipboard.writeText(msg.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (msg.role === 'user') {
    return (
      <div className="flex items-start gap-3 justify-end">
        <div className="max-w-lg bg-[#1428A0] text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm">
          {msg.content}
        </div>
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
          <User size={16} className="text-gray-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-full bg-[#1428A0] flex items-center justify-center shrink-0 shadow">
        <Bot size={16} className="text-white" />
      </div>
      <div className="max-w-2xl flex-1">
        <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
          <div className="space-y-1 mb-3">
            {renderMarkdown(msg.content)}
          </div>

          {/* Action buttons */}
          {(msg.relatedVideo || msg.relatedQuiz) && (
            <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
              {msg.relatedVideo && (
                <button
                  onClick={() => onFindVideo(msg.relatedVideo)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#1428A0] border border-[#1428A0]/30 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-[#1428A0] hover:text-white transition-all"
                >
                  <Play size={11} fill="currentColor" /> Find in Lecture Video
                </button>
              )}
              {msg.relatedQuiz && (
                <button
                  onClick={() => onGoQuiz(msg.relatedQuiz)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-purple-700 border border-purple-200 bg-purple-50 px-3 py-1.5 rounded-lg hover:bg-purple-700 hover:text-white transition-all"
                >
                  <HelpCircle size={11} /> Go to Quiz
                </button>
              )}
              <button
                onClick={copyText}
                className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 ml-auto transition-colors"
              >
                {copied ? <Check size={11} /> : <Copy size={11} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AITutor({ onNavigate }) {
  const [messages, setMessages] = useState(aiChatHistory);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = async (text) => {
    const q = text || input.trim();
    if (!q) return;
    setInput('');
    const userMsg = { id: Date.now(), role: 'user', content: q };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);
    await new Promise(r => setTimeout(r, 900 + Math.random() * 600));
    const response = getResponse(q);
    const botMsg = { id: Date.now() + 1, role: 'assistant', content: response.text, relatedVideo: response.relatedVideo, relatedQuiz: response.relatedQuiz };
    setMessages(prev => [...prev, botMsg]);
    setLoading(false);
  };

  const handleFindVideo = (videoId) => {
    const { videos } = require('../data/mockData');
    const video = videos.find(v => v.id === videoId);
    if (video) onNavigate('archive', { playVideo: video });
  };

  const handleGoQuiz = () => {
    onNavigate('quiz');
  };

  const notes = messages
    .filter(m => m.role === 'assistant')
    .map(m => m.content.replace(/\*\*/g, '').replace(/\*/g, ''))
    .join('\n\n---\n\n');

  return (
    <div className="flex h-full" style={{ height: 'calc(100vh - 56px)' }}>
      {/* Main Chat */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-200 mb-0 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#1428A0] flex items-center justify-center shadow">
              <Sparkles size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900">Samsung AI Tutor</h1>
              <p className="text-xs text-gray-400">Class 10 · CBSE · Always ready to help</p>
            </div>
          </div>
          <button
            onClick={() => setShowNotes(!showNotes)}
            className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg border transition-all
              ${showNotes ? 'bg-[#1428A0] text-white border-[#1428A0]' : 'text-gray-600 border-gray-200 hover:border-[#1428A0]'}`}
          >
            <FileText size={14} /> Notes {showNotes ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-2">
          {messages.length === 0 && (
            <div className="text-center pt-16">
              <div className="w-16 h-16 rounded-2xl bg-[#1428A0] flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Bot size={30} className="text-white" />
              </div>
              <h2 className="text-lg font-bold text-gray-900">Hi Shahbas! 👋</h2>
              <p className="text-gray-500 text-sm mt-1 mb-6">Ask me anything about your Class 10 subjects</p>
              <div className="flex flex-wrap gap-2 justify-center max-w-lg mx-auto">
                {suggestions.map(s => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-sm text-[#1428A0] border border-[#1428A0]/30 bg-blue-50 px-3 py-1.5 rounded-full hover:bg-[#1428A0] hover:text-white transition-all"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map(msg => (
            <Message
              key={msg.id}
              msg={msg}
              onFindVideo={handleFindVideo}
              onGoQuiz={handleGoQuiz}
            />
          ))}

          {loading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#1428A0] flex items-center justify-center shrink-0">
                <Bot size={16} className="text-white" />
              </div>
              <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                <div className="flex gap-1.5 items-center h-5">
                  {[0, 1, 2].map(i => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full bg-[#1428A0]/60 animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        {messages.length > 0 && (
          <div className="flex gap-2 overflow-x-auto py-2 shrink-0 scrollbar-hide">
            {suggestions.slice(0, 4).map(s => (
              <button
                key={s}
                onClick={() => send(s)}
                className="text-xs text-gray-600 border border-gray-200 px-3 py-1.5 rounded-full hover:border-[#1428A0] hover:text-[#1428A0] whitespace-nowrap transition-all shrink-0"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="pt-3 border-t border-gray-200 shrink-0">
          <div className="flex items-end gap-2 bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm focus-within:border-[#1428A0] transition-colors">
            <textarea
              className="flex-1 resize-none outline-none text-sm text-gray-800 placeholder-gray-400 max-h-32"
              placeholder="Ask anything about your syllabus..."
              rows={1}
              value={input}
              onChange={e => {
                setInput(e.target.value);
                e.target.style.height = 'auto';
                e.target.style.height = e.target.scrollHeight + 'px';
              }}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
              }}
            />
            <button
              onClick={() => send()}
              disabled={!input.trim() || loading}
              className="w-8 h-8 rounded-xl bg-[#1428A0] text-white flex items-center justify-center hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all shrink-0"
            >
              <Send size={14} />
            </button>
          </div>
          <p className="text-[10px] text-gray-400 text-center mt-2">Press Enter to send · Shift+Enter for new line</p>
        </div>
      </div>

      {/* Notes Panel */}
      {showNotes && (
        <div className="w-72 ml-5 border-l border-gray-200 pl-5 flex flex-col" style={{ height: 'calc(100vh - 56px)' }}>
          <div className="flex items-center justify-between mb-3 shrink-0">
            <h2 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
              <FileText size={15} className="text-[#1428A0]" /> Session Notes
            </h2>
            <button onClick={() => setShowNotes(false)} className="text-gray-400 hover:text-gray-600">
              <X size={16} />
            </button>
          </div>
          <p className="text-[11px] text-gray-500 mb-3">Auto-summarized from this conversation</p>
          <div className="flex-1 overflow-y-auto bg-gray-50 rounded-xl p-3 border border-gray-100">
            {notes ? (
              <pre className="text-xs text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">{notes}</pre>
            ) : (
              <p className="text-xs text-gray-400 text-center pt-8">Start a conversation to generate notes</p>
            )}
          </div>
          <button className="mt-3 w-full text-xs font-semibold text-[#1428A0] border border-[#1428A0]/30 py-2 rounded-lg hover:bg-[#1428A0] hover:text-white transition-all shrink-0">
            Download Notes (PDF)
          </button>
        </div>
      )}
    </div>
  );
}
