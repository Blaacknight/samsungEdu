import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize, SkipBack, SkipForward, ArrowLeft, ThumbsUp, Share2, Bookmark, Eye, Clock, BookOpen } from 'lucide-react';
import { videos, formatTime } from '../data/mockData';

function formatDuration(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function SmallVideoCard({ video, onPlay }) {
  return (
    <button
      className="flex gap-2.5 w-full text-left hover:bg-gray-50 rounded-lg p-1.5 transition-colors group"
      onClick={() => onPlay(video)}
    >
      <div className="relative shrink-0 w-28 h-16 bg-gray-200 rounded-lg overflow-hidden">
        <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover"
          onError={e => e.target.style.display = 'none'} />
        <span className="absolute bottom-1 right-1 bg-black/75 text-white text-[9px] px-1 py-0.5 rounded font-mono">{video.duration}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-gray-800 line-clamp-2 group-hover:text-[#1428A0] leading-snug">{video.title}</p>
        <p className="text-[10px] text-gray-500 mt-1">{video.subject}</p>
        <p className="text-[10px] text-gray-400">{video.views.toLocaleString()} views</p>
      </div>
    </button>
  );
}

export default function VideoPlayer({ video, onBack, onPlayVideo }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(80);
  const [fullscreen, setFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const intervalRef = useRef(null);
  const containerRef = useRef(null);
  const hideTimer = useRef(null);

  const relatedVideos = videos.filter(v => v.id !== video.id && v.subject === video.subject).slice(0, 5);
  const moreVideos = videos.filter(v => v.id !== video.id && v.subject !== video.subject).slice(0, 3);

  useEffect(() => {
    setPlaying(false);
    setProgress(0);
    setElapsed(0);
  }, [video.id]);

  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        setElapsed(prev => {
          const next = prev + 1;
          if (next >= video.durationSeconds) {
            setPlaying(false);
            clearInterval(intervalRef.current);
            return video.durationSeconds;
          }
          setProgress((next / video.durationSeconds) * 100);
          return next;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [playing, video.durationSeconds]);

  const handleMouseMove = () => {
    setShowControls(true);
    clearTimeout(hideTimer.current);
    if (playing) {
      hideTimer.current = setTimeout(() => setShowControls(false), 2500);
    }
  };

  const seek = (e) => {
    const bar = e.currentTarget;
    const rect = bar.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    const newElapsed = Math.floor(ratio * video.durationSeconds);
    setElapsed(newElapsed);
    setProgress(ratio * 100);
  };

  const toggleFS = () => {
    if (!fullscreen) {
      containerRef.current?.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
    setFullscreen(!fullscreen);
  };

  return (
    <div className="flex gap-0 min-h-full">
      {/* Player + Details - 80% */}
      <div className="flex-[4] pr-5 min-w-0">
        {/* Back button */}
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-[#1428A0] mb-3 font-medium transition-colors"
        >
          <ArrowLeft size={16} /> Back to Archive
        </button>

        {/* Video Player */}
        <div
          ref={containerRef}
          className="relative bg-black rounded-xl overflow-hidden aspect-video cursor-pointer select-none"
          onMouseMove={handleMouseMove}
          onClick={() => setPlaying(!playing)}
        >
          {/* Thumbnail as placeholder */}
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover opacity-60"
            onError={e => e.target.style.display = 'none'}
          />

          {/* Center play overlay */}
          {!playing && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/40">
                <Play size={28} className="text-white ml-1" fill="white" />
              </div>
            </div>
          )}

          {/* Controls */}
          <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}
            onClick={e => e.stopPropagation()}>
            {/* Progress bar */}
            <div
              className="w-full h-1 bg-white/30 rounded-full mb-3 cursor-pointer hover:h-1.5 transition-all"
              onClick={seek}
            >
              <div
                className="h-full bg-[#1428A0] rounded-full relative"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow" />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={() => setPlaying(!playing)} className="text-white hover:text-blue-300">
                {playing ? <Pause size={20} fill="white" /> : <Play size={20} fill="white" />}
              </button>
              <button onClick={() => setElapsed(Math.max(0, elapsed - 10))} className="text-white hover:text-blue-300">
                <SkipBack size={16} />
              </button>
              <button onClick={() => setElapsed(Math.min(video.durationSeconds, elapsed + 10))} className="text-white hover:text-blue-300">
                <SkipForward size={16} />
              </button>
              <span className="text-white text-xs font-mono">{formatDuration(elapsed)} / {video.duration}</span>

              <div className="flex items-center gap-2 ml-2">
                <button onClick={() => setMuted(!muted)} className="text-white hover:text-blue-300">
                  {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <input
                  type="range" min="0" max="100" value={muted ? 0 : volume}
                  onChange={e => { setVolume(e.target.value); setMuted(false); }}
                  className="w-20 accent-[#1428A0]"
                />
              </div>

              <div className="ml-auto">
                <button onClick={toggleFS} className="text-white hover:text-blue-300">
                  {fullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Video details */}
        <div className="mt-4">
          <h1 className="text-lg font-bold text-gray-900 leading-snug">{video.title}</h1>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span className="flex items-center gap-1"><Eye size={14} /> {video.views.toLocaleString()} views</span>
              <span>{formatTime(video.uploadedAt)}</span>
              <span className="flex items-center gap-1"><BookOpen size={14} /> {video.chapter}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLiked(!liked)}
                className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full border transition-all ${liked ? 'bg-[#1428A0] text-white border-[#1428A0]' : 'text-gray-600 border-gray-200 hover:border-[#1428A0]'}`}
              >
                <ThumbsUp size={14} fill={liked ? 'white' : 'none'} /> Like
              </button>
              <button className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 hover:border-[#1428A0] transition-all">
                <Share2 size={14} /> Share
              </button>
              <button
                onClick={() => setBookmarked(!bookmarked)}
                className={`p-2 rounded-full border transition-all ${bookmarked ? 'bg-[#1428A0] text-white border-[#1428A0]' : 'text-gray-600 border-gray-200 hover:border-[#1428A0]'}`}
              >
                <Bookmark size={14} fill={bookmarked ? 'white' : 'none'} />
              </button>
            </div>
          </div>

          <div className="mt-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-[#1428A0] text-white flex items-center justify-center text-xs font-bold shrink-0">
                {video.teacher.split(' ').map(w => w[0]).join('')}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{video.teacher}</p>
                <p className="text-[11px] text-gray-500">Class 10 · {video.subject}</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{video.description}</p>
            <div className="mt-3">
              <p className="text-xs font-semibold text-gray-600 mb-2">Key Points</p>
              <div className="grid grid-cols-2 gap-1.5">
                {video.keyPoints.map((pt, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1428A0] shrink-0" />
                    {pt}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right sidebar - What to watch next */}
      <div className="flex-[1.5] pl-5 border-l border-gray-200 min-w-0">
        <h2 className="text-sm font-bold text-gray-900 mb-1">Up Next</h2>
        <p className="text-xs text-gray-400 mb-3">From {video.subject}</p>
        <div className="space-y-2">
          {relatedVideos.map(v => (
            <SmallVideoCard key={v.id} video={v} onPlay={onPlayVideo} />
          ))}
        </div>
        {moreVideos.length > 0 && (
          <>
            <div className="my-4 border-t border-gray-200" />
            <h3 className="text-sm font-bold text-gray-900 mb-3">More to Explore</h3>
            <div className="space-y-2">
              {moreVideos.map(v => (
                <SmallVideoCard key={v.id} video={v} onPlay={onPlayVideo} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
