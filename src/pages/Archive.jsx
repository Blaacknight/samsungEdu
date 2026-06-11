import React, { useState, useMemo } from 'react';
import { Filter, Clock, BookOpen, Search } from 'lucide-react';
import { videos, recommendedVideos, subjects, formatTime } from '../data/mockData';
import VideoCard from '../components/VideoCard';

const timeFilters = [
  { label: 'All Time', value: 'all' },
  { label: 'Last Hour', value: '1h' },
  { label: 'Last Day', value: '24h' },
  { label: 'Last Week', value: '7d' },
];

function SmallVideoCard({ video, onPlay }) {
  return (
    <button
      className="flex gap-2.5 w-full text-left hover:bg-gray-50 rounded-lg p-1.5 transition-colors group"
      onClick={() => onPlay(video)}
    >
      <div className="relative shrink-0 w-28 h-16 bg-gray-200 rounded-lg overflow-hidden">
        <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover"
          onError={e => e.target.style.display = 'none'} />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors rounded-lg" />
        <span className="absolute bottom-1 right-1 bg-black/75 text-white text-[9px] px-1 py-0.5 rounded font-mono">
          {video.duration}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-gray-800 line-clamp-2 group-hover:text-[#1428A0] leading-snug">{video.title}</p>
        <p className="text-[10px] text-gray-500 mt-1">{video.subject} · {video.chapter}</p>
        <p className="text-[10px] text-gray-400 mt-0.5">{formatTime(video.uploadedAt)}</p>
      </div>
    </button>
  );
}

export default function Archive({ onPlayVideo, initialFilter }) {
  const [subjectFilter, setSubjectFilter] = useState(initialFilter?.subject || 'all');
  const [timeFilter, setTimeFilter] = useState('all');

  const filtered = useMemo(() => {
    const now = Date.now();
    const cutoffs = { '1h': 3600000, '24h': 86400000, '7d': 604800000 };
    return videos.filter(v => {
      const subOk = subjectFilter === 'all' || v.subject === subjectFilter;
      const timeOk = timeFilter === 'all' || (now - v.uploadedAt) <= cutoffs[timeFilter];
      return subOk && timeOk;
    });
  }, [subjectFilter, timeFilter]);

  return (
    <div className="flex gap-0 min-h-full">
      {/* Main list - 60% */}
      <div className="flex-[3] pr-5 min-w-0">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-gray-900">Video Archive</h1>
          <span className="text-sm text-gray-400">{filtered.length} videos</span>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-5">
          <div className="flex items-center gap-1.5">
            <Filter size={14} className="text-gray-400" />
            <span className="text-xs text-gray-500 font-medium">Subject:</span>
          </div>
          {['all', ...subjects].map(s => (
            <button
              key={s}
              onClick={() => setSubjectFilter(s)}
              className={`text-xs px-3 py-1 rounded-full border transition-all font-medium
                ${subjectFilter === s
                  ? 'bg-[#1428A0] text-white border-[#1428A0]'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#1428A0] hover:text-[#1428A0]'
                }`}
            >
              {s === 'all' ? 'All Subjects' : s}
            </button>
          ))}
          <div className="flex items-center gap-1.5 ml-2">
            <Clock size={14} className="text-gray-400" />
          </div>
          {timeFilters.map(tf => (
            <button
              key={tf.value}
              onClick={() => setTimeFilter(tf.value)}
              className={`text-xs px-3 py-1 rounded-full border transition-all font-medium
                ${timeFilter === tf.value
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                }`}
            >
              {tf.label}
            </button>
          ))}
        </div>

        {/* Video list */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
              <p className="font-medium">No videos match your filters</p>
              <p className="text-sm mt-1">Try adjusting the subject or time filter</p>
            </div>
          ) : (
            filtered.map(v => (
              <VideoCard key={v.id} video={v} onPlay={onPlayVideo} />
            ))
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="w-px bg-gray-200 mx-0 shrink-0" />

      {/* Recommendations - 40% */}
      <div className="flex-[2] pl-5 min-w-0">
        <div className="sticky top-0">
          <h2 className="text-sm font-bold text-gray-900 mb-1">Recommended For You</h2>
          <p className="text-xs text-gray-400 mb-4">Based on your recent sessions</p>
          <div className="space-y-2">
            {recommendedVideos.map(v => (
              <SmallVideoCard key={v.id} video={v} onPlay={onPlayVideo} />
            ))}
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Continue Watching</h3>
            <div className="space-y-2">
              {videos.slice(4, 7).map(v => (
                <SmallVideoCard key={v.id} video={v} onPlay={onPlayVideo} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
