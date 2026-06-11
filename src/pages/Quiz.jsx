import React, { useState } from 'react';
import { TrendingUp, Target, Search, Filter, ChevronDown, Clock, BookOpen, Play, BarChart2, CheckCircle } from 'lucide-react';
import { quizList, subjects, topicProficiency, recentQuizScores, proficiencyConfig } from '../data/mockData';
import QuizFlow from '../components/QuizFlow';

const diffColor = {
  Easy: 'bg-green-100 text-green-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  Hard: 'bg-red-100 text-red-700',
};

function MiniBarChart({ data, subject }) {
  const max = Math.max(...data);
  const labels = ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'];
  return (
    <div className="flex items-end gap-1.5 h-20">
      {data.map((val, i) => (
        <div key={i} className="flex flex-col items-center gap-1 flex-1">
          <span className="text-[9px] text-gray-400">{val}%</span>
          <div className="w-full rounded-t-sm bg-[#1428A0] transition-all" style={{ height: `${(val / max) * 56}px` }} />
          <span className="text-[9px] text-gray-400">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

export default function Quiz() {
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSubject, setFilterSubject] = useState('all');
  const [activeQuiz, setActiveQuiz] = useState(null);

  const proficiency = topicProficiency[selectedSubject] || [];
  const scores = recentQuizScores[selectedSubject] || [];

  const filteredQuizzes = quizList.filter(q => {
    const matchSub = filterSubject === 'all' || q.subject === filterSubject;
    const matchSearch = !searchQuery || q.title.toLowerCase().includes(searchQuery.toLowerCase()) || q.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSub && matchSearch;
  });

  const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

  const recommendedQuizzes = quizList.filter(q => q.subject === selectedSubject).slice(0, 3);

  return (
    <div>
      {activeQuiz && <QuizFlow quiz={activeQuiz} onClose={() => setActiveQuiz(null)} />}

      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-bold text-gray-900">Quiz Performance</h1>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Subject:</span>
          <div className="relative">
            <select
              value={selectedSubject}
              onChange={e => setSelectedSubject(e.target.value)}
              className="text-sm font-semibold text-[#1428A0] border border-[#1428A0]/30 bg-blue-50 rounded-lg px-3 py-1.5 pr-7 outline-none appearance-none cursor-pointer"
            >
              {subjects.map(s => <option key={s}>{s}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#1428A0] pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Stats + Chart + Topics layout */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* Stats cards */}
        <div className="col-span-1 space-y-3">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={16} className="text-[#1428A0]" />
              <span className="text-xs font-semibold text-gray-500">Average Score</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{avgScore}<span className="text-lg text-gray-400">%</span></p>
            <p className="text-xs text-gray-400 mt-1">Last 5 quizzes · {selectedSubject}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle size={16} className="text-green-600" />
              <span className="text-xs font-semibold text-gray-500">Quizzes Taken</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{quizList.filter(q => q.subject === selectedSubject && q.score !== null).length}</p>
            <p className="text-xs text-gray-400 mt-1">Completed · {selectedSubject}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target size={16} className="text-purple-600" />
              <span className="text-xs font-semibold text-gray-500">Best Score</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{Math.max(...scores)}<span className="text-lg text-gray-400">%</span></p>
            <p className="text-xs text-gray-400 mt-1">Personal best</p>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 size={16} className="text-[#1428A0]" />
            <h3 className="text-sm font-bold text-gray-900">Last 5 Quiz Scores</h3>
          </div>
          <MiniBarChart data={scores} subject={selectedSubject} />
          <p className="text-[11px] text-gray-400 text-center mt-2">{selectedSubject} · Recent Performance</p>
        </div>

        {/* Recommended quizzes */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <h3 className="text-sm font-bold text-gray-900 mb-3">Recommended Quizzes</h3>
          <div className="space-y-2.5">
            {recommendedQuizzes.map(q => (
              <button
                key={q.id}
                onClick={() => q.hasFullData ? setActiveQuiz(q) : null}
                className="w-full flex items-center gap-2 text-left hover:bg-gray-50 rounded-lg p-1.5 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#1428A0]/10 flex items-center justify-center shrink-0">
                  <BookOpen size={14} className="text-[#1428A0]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-800 truncate group-hover:text-[#1428A0]">{q.title}</p>
                  <p className="text-[10px] text-gray-400">{q.questions} Qs · {q.duration}</p>
                </div>
                <Play size={12} className="text-gray-300 group-hover:text-[#1428A0] shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Topic Proficiency */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
        <h3 className="text-sm font-bold text-gray-900 mb-4">Topic Proficiency · {selectedSubject}</h3>
        <div className="grid grid-cols-2 gap-3">
          {proficiency.map(tp => {
            const cfg = proficiencyConfig[tp.level] || proficiencyConfig['Developing'];
            return (
              <div key={tp.topic} className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-700 truncate">{tp.topic}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ml-2 shrink-0 ${cfg.color}`}>{tp.level}</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full">
                    <div className={`h-full rounded-full transition-all duration-500 ${cfg.bar}`} style={{ width: `${tp.score}%` }} />
                  </div>
                  <span className="text-[10px] text-gray-400">{tp.score}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quiz Library */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">Quiz Library</h2>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-1.5">
            <Search size={14} className="text-gray-400" />
            <input
              className="text-sm outline-none bg-transparent placeholder-gray-400 w-44"
              placeholder="Search quizzes..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-1.5">
            <Filter size={14} className="text-gray-400" />
          </div>
          {['all', ...subjects].map(s => (
            <button
              key={s}
              onClick={() => setFilterSubject(s)}
              className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all
                ${filterSubject === s ? 'bg-[#1428A0] text-white border-[#1428A0]' : 'bg-white text-gray-600 border-gray-200 hover:border-[#1428A0]'}`}
            >
              {s === 'all' ? 'All' : s}
            </button>
          ))}
        </div>

        {/* Quiz list */}
        <div className="space-y-2">
          {filteredQuizzes.map(q => (
            <div key={q.id} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4 hover:shadow-sm transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-[#1428A0]/10 flex items-center justify-center shrink-0">
                <BookOpen size={18} className="text-[#1428A0]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm font-semibold text-gray-900 truncate">{q.title}</h3>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${diffColor[q.difficulty]}`}>{q.difficulty}</span>
                </div>
                <div className="flex items-center gap-3 mt-1 flex-wrap">
                  <span className="text-[11px] text-gray-500 flex items-center gap-1"><BookOpen size={10} /> {q.subject} · {q.chapter}</span>
                  <span className="text-[11px] text-gray-400 flex items-center gap-1"><Clock size={10} /> {q.duration} · {q.questions} questions</span>
                  {q.date && <span className="text-[11px] text-gray-400">{q.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>}
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {q.score !== null ? (
                  <div className="text-right">
                    <p className={`text-lg font-bold ${q.score >= 80 ? 'text-green-600' : q.score >= 60 ? 'text-yellow-600' : 'text-red-500'}`}>{q.score}%</p>
                    <p className="text-[10px] text-gray-400">Score</p>
                  </div>
                ) : null}
                <button
                  onClick={() => q.hasFullData ? setActiveQuiz(q) : alert('Full quiz data only available for "Quadratic Equations – Full Chapter Test". Try that one!')}
                  className="flex items-center gap-1.5 text-xs font-bold text-white bg-[#1428A0] px-3 py-2 rounded-lg hover:bg-blue-800 transition-colors"
                >
                  <Play size={12} fill="white" />
                  {q.score !== null ? 'Retry' : 'Start'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
