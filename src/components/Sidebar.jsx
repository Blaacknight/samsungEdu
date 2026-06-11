import React from 'react';
import { Archive, HelpCircle, Bot, ChevronRight } from 'lucide-react';

const navItems = [
  { id: 'archive', label: 'Archive', icon: Archive },
  { id: 'quiz', label: 'Quiz', icon: HelpCircle },
  { id: 'ai-tutor', label: 'AI Tutor', icon: Bot },
];

export default function Sidebar({ active, onNavigate }) {
  return (
    <aside className="fixed left-0 top-14 bottom-0 w-[200px] bg-white border-r border-gray-200 flex flex-col z-40 py-4">
      <div className="px-3 mb-2">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-3">Menu</p>
      </div>
      <nav className="flex flex-col gap-1 px-3">
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group w-full text-left
                ${isActive
                  ? 'bg-[#1428A0] text-white shadow-sm'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-[#1428A0]'
                }`}
            >
              <Icon size={18} className={isActive ? 'text-white' : 'text-gray-500 group-hover:text-[#1428A0]'} />
              <span className="flex-1">{label}</span>
              {isActive && <ChevronRight size={14} className="text-white/70" />}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto px-3">
        <div className="bg-[#1428A0]/5 rounded-xl p-3 border border-[#1428A0]/10">
          <p className="text-xs font-semibold text-[#1428A0] mb-1">Class 10 · CBSE</p>
          <p className="text-[11px] text-gray-500">Maths · Physics · Chemistry · Biology</p>
        </div>
      </div>
    </aside>
  );
}
