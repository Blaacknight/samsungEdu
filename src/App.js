import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Archive from './pages/Archive';
import VideoPlayer from './pages/VideoPlayer';
import AITutor from './pages/AITutor';
import Quiz from './pages/Quiz';
import { Bot } from 'lucide-react';

export default function App() {
  const [page, setPage] = useState('archive');
  const [playingVideo, setPlayingVideo] = useState(null);

  const navigate = (target, params = {}) => {
    if (target === 'archive') {
      if (params.playVideo) {
        setPlayingVideo(params.playVideo);
        setPage('archive');
      } else {
        setPlayingVideo(null);
        setPage('archive');
      }
    } else {
      setPlayingVideo(null);
      setPage(target);
    }
  };

  const handlePlayVideo = (video) => {
    setPlayingVideo(video);
    setPage('archive');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f4f4f4]">
      <Header onSearch={() => {}} onNavigate={navigate} />

      <div className="flex pt-14">
        <Sidebar active={page} onNavigate={navigate} />

        <main className="ml-[200px] flex-1 min-h-screen">
          <div className="max-w-7xl mx-auto px-6 py-6">
            {page === 'archive' && !playingVideo && (
              <Archive onPlayVideo={handlePlayVideo} />
            )}
            {page === 'archive' && playingVideo && (
              <VideoPlayer
                video={playingVideo}
                onBack={() => setPlayingVideo(null)}
                onPlayVideo={handlePlayVideo}
              />
            )}
            {page === 'quiz' && <Quiz />}
            {page === 'ai-tutor' && <AITutor onNavigate={navigate} />}
          </div>
        </main>
      </div>

      {page !== 'ai-tutor' && (
        <button
          onClick={() => navigate('ai-tutor')}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[#1428A0] text-white shadow-xl flex items-center justify-center hover:bg-blue-800 hover:scale-110 transition-all duration-200 z-50 group"
          title="Open AI Tutor"
        >
          <Bot size={24} />
          <span className="absolute right-full mr-3 bg-black text-white text-xs px-2 py-1 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            AI Tutor
          </span>
        </button>
      )}
    </div>
  );
}
