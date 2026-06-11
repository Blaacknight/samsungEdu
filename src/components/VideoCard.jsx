import React, { useState } from 'react';
import { Play, Clock, BookOpen, Eye, ChevronDown, ChevronUp, Tag } from 'lucide-react';
import { formatTime } from '../data/mockData';

const subjectColor = {
  Mathematics: 'bg-blue-100 text-blue-700',
  Physics: 'bg-indigo-100 text-indigo-700',
  Chemistry: 'bg-green-100 text-green-700',
  Biology: 'bg-emerald-100 text-emerald-700',
};

export default function VideoCard({ video, onPlay }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`bg-white rounded-xl border border-gray-200 overflow-hidden transition-all duration-200 hover:shadow-md ${expanded ? 'shadow-md' : ''}`}>
      <div className="flex gap-0">
        {/* Thumbnail */}
        <button
          className="relative shrink-0 w-44 h-28 bg-gray-200 overflow-hidden group"
          onClick={() => onPlay(video)}
        >
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover"
            onError={e => { e.target.style.display = 'none'; }}
          />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow">
              <Play size={16} className="text-[#1428A0] ml-0.5" fill="#1428A0" />
            </div>
          </div>
          {/* Duration badge */}
          <span className="absolute bottom-1.5 right-1.5 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded font-mono">
            {video.duration}
          </span>
          {/* Subject gradient strip */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#1428A0]" />
        </button>

        {/* Info */}
        <div className="flex-1 p-3 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3
                className="text-sm font-semibold text-gray-900 leading-snug cursor-pointer hover:text-[#1428A0] line-clamp-2"
                onClick={() => onPlay(video)}
              >
                {video.title}
              </h3>
              <button
                className="shrink-0 text-gray-400 hover:text-[#1428A0] mt-0.5"
                onClick={() => setExpanded(!expanded)}
                title={expanded ? 'Collapse' : 'Expand'}
              >
                {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${subjectColor[video.subject] || 'bg-gray-100 text-gray-600'}`}>
                {video.subject}
              </span>
              <span className="flex items-center gap-1 text-[11px] text-gray-500">
                <BookOpen size={11} /> {video.chapter}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-gray-400 mt-2">
            <span className="flex items-center gap-1"><Clock size={11} /> {video.duration}</span>
            <span className="flex items-center gap-1"><Eye size={11} /> {video.views.toLocaleString()} views</span>
            <span>{formatTime(video.uploadedAt)}</span>
          </div>
        </div>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div className="border-t border-gray-100 px-4 py-3 bg-gray-50 space-y-3">
          <p className="text-xs text-gray-600 leading-relaxed">{video.description}</p>
          <div>
            <p className="text-[11px] font-semibold text-gray-700 mb-1.5">Key Points Covered</p>
            <ul className="space-y-1">
              {video.keyPoints.map((pt, i) => (
                <li key={i} className="flex items-center gap-2 text-[11px] text-gray-600">
                  <span className="w-4 h-4 rounded-full bg-[#1428A0] text-white text-[9px] flex items-center justify-center shrink-0">{i + 1}</span>
                  {pt}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center gap-1 flex-wrap">
            <Tag size={11} className="text-gray-400" />
            {video.tags.map(tag => (
              <span key={tag} className="text-[10px] bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded">#{tag}</span>
            ))}
          </div>
          <div className="flex gap-2 pt-1">
            <button
              onClick={() => onPlay(video)}
              className="flex items-center gap-1.5 text-xs font-semibold text-white bg-[#1428A0] px-3 py-1.5 rounded-lg hover:bg-blue-800 transition-colors"
            >
              <Play size={12} fill="white" /> Watch Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
