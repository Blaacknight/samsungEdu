import React, { useState } from 'react';
import { CheckCircle, XCircle, ChevronRight, RotateCcw, Trophy, ArrowLeft } from 'lucide-react';
import { quizQuestions } from '../data/mockData';

export default function QuizFlow({ quiz, onClose }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const q = quizQuestions[current];
  const total = quizQuestions.length;

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    setAnswers(prev => [...prev, { questionId: q.id, selected, correct: q.correct }]);
  };

  const handleNext = () => {
    if (current + 1 >= total) {
      setFinished(true);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setSubmitted(false);
    }
  };

  const score = answers.filter(a => a.selected === a.correct).length;

  if (finished) {
    const pct = Math.round((score / total) * 100);
    const grade = pct >= 90 ? 'Excellent!' : pct >= 75 ? 'Well Done!' : pct >= 60 ? 'Good Effort' : 'Keep Practicing';
    return (
      <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-[#1428A0] flex items-center justify-center mx-auto mb-4">
            <Trophy size={36} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">{grade}</h2>
          <p className="text-gray-500 text-sm mb-6">{quiz.title}</p>

          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-[#1428A0]">{pct}%</p>
              <p className="text-xs text-gray-400 mt-1">Score</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-green-600">{score}</p>
              <p className="text-xs text-gray-400 mt-1">Correct</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-red-500">{total - score}</p>
              <p className="text-xs text-gray-400 mt-1">Wrong</p>
            </div>
          </div>

          {/* Progress ring */}
          <div className="relative w-24 h-24 mx-auto mb-6">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#f3f4f6" strokeWidth="10" />
              <circle
                cx="50" cy="50" r="40" fill="none" stroke="#1428A0" strokeWidth="10"
                strokeDasharray={`${pct * 2.51} 251`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold text-[#1428A0]">{pct}%</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 text-sm font-semibold text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => { setCurrent(0); setSelected(null); setSubmitted(false); setAnswers([]); setFinished(false); }}
              className="flex-1 py-2.5 text-sm font-semibold text-white bg-[#1428A0] rounded-xl hover:bg-blue-800 transition-colors flex items-center justify-center gap-2"
            >
              <RotateCcw size={14} /> Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden">
        {/* Header */}
        <div className="bg-[#1428A0] px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <button onClick={onClose} className="text-white/70 hover:text-white flex items-center gap-1 text-sm">
              <ArrowLeft size={14} /> Exit
            </button>
            <span className="text-white/80 text-sm font-medium">{current + 1} / {total}</span>
          </div>
          {/* Progress bar */}
          <div className="w-full h-1.5 bg-white/20 rounded-full">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${((current) / total) * 100}%` }}
            />
          </div>
          <p className="text-white/60 text-xs mt-2">{quiz.title}</p>
        </div>

        <div className="p-6">
          {/* Question */}
          <p className="text-base font-semibold text-gray-900 leading-relaxed mb-5">{q.question}</p>

          {/* Options */}
          <div className="space-y-2.5 mb-5">
            {q.options.map((opt, i) => {
              let style = 'border-gray-200 bg-white text-gray-700 hover:border-[#1428A0] hover:bg-blue-50';
              if (selected === i && !submitted) style = 'border-[#1428A0] bg-blue-50 text-[#1428A0]';
              if (submitted) {
                if (i === q.correct) style = 'border-green-500 bg-green-50 text-green-700';
                else if (i === selected && selected !== q.correct) style = 'border-red-400 bg-red-50 text-red-600';
                else style = 'border-gray-200 bg-white text-gray-400';
              }
              return (
                <button
                  key={i}
                  disabled={submitted}
                  onClick={() => setSelected(i)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 text-sm text-left transition-all font-medium ${style}`}
                >
                  <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs shrink-0 font-bold
                    ${submitted && i === q.correct ? 'border-green-500 bg-green-500 text-white' : 
                      submitted && i === selected && selected !== q.correct ? 'border-red-400 bg-red-400 text-white' :
                      selected === i ? 'border-[#1428A0] bg-[#1428A0] text-white' : 'border-current'}`}>
                    {submitted && i === q.correct ? <CheckCircle size={14} /> :
                     submitted && i === selected && selected !== q.correct ? <XCircle size={14} /> :
                     String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {submitted && (
            <div className={`p-4 rounded-xl mb-5 border ${selected === q.correct ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
              <div className="flex items-center gap-2 mb-2">
                {selected === q.correct
                  ? <CheckCircle size={16} className="text-green-600" />
                  : <XCircle size={16} className="text-red-500" />
                }
                <p className={`text-sm font-bold ${selected === q.correct ? 'text-green-700' : 'text-red-600'}`}>
                  {selected === q.correct ? 'Correct!' : 'Incorrect'}
                </p>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed">{q.explanation}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            {!submitted ? (
              <button
                onClick={handleSubmit}
                disabled={selected === null}
                className="flex-1 py-3 text-sm font-bold text-white bg-[#1428A0] rounded-xl hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="flex-1 py-3 text-sm font-bold text-white bg-[#1428A0] rounded-xl hover:bg-blue-800 transition-all flex items-center justify-center gap-2"
              >
                {current + 1 >= total ? 'See Results' : 'Next Question'}
                <ChevronRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
