import React, { useState, useEffect } from 'react';
import { Music, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/audio';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [track, setTrack] = useState<'romantic' | 'happy'>('romantic');
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    setIsPlaying(soundEngine.getIsPlaying());
  }, []);

  const handleToggle = () => {
    const newState = soundEngine.toggleMusic();
    setIsPlaying(newState);
  };

  const handleTrackChange = (newTrack: 'romantic' | 'happy') => {
    setTrack(newTrack);
    soundEngine.setTrack(newTrack);
    if (!isPlaying) {
      soundEngine.toggleMusic(true);
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col items-end gap-2">
      <div className="flex items-center gap-2">
        {/* Track switch menu */}
        {showDropdown && (
          <div className="glass-panel p-2 rounded-2xl flex flex-col gap-1 text-xs shadow-xl animate-fade-in backdrop-blur-md">
            <button
              onClick={() => handleTrackChange('romantic')}
              className={`px-3 py-1.5 rounded-xl text-left transition-all flex items-center gap-1.5 ${
                track === 'romantic'
                  ? 'bg-pink-500/30 text-pink-200 border border-pink-400/30 font-medium'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-pink-300" />
              Romantic Ambient
            </button>
            <button
              onClick={() => handleTrackChange('happy')}
              className={`px-3 py-1.5 rounded-xl text-left transition-all flex items-center gap-1.5 ${
                track === 'happy'
                  ? 'bg-amber-500/30 text-amber-200 border border-amber-400/30 font-medium'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              🎵 Happy Birthday
            </button>
          </div>
        )}

        {/* Music button bar */}
        <div
          className={`glass-panel px-3.5 py-2 rounded-full flex items-center gap-2 text-xs font-medium transition-all group ${
            isPlaying
              ? 'border-pink-400/50 shadow-[0_0_15px_rgba(236,72,153,0.3)] text-pink-200'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <button
            onClick={handleToggle}
            onContextMenu={(e) => {
              e.preventDefault();
              setShowDropdown(!showDropdown);
            }}
            className="flex items-center gap-2 cursor-pointer focus:outline-none"
            title="Click to toggle music. Right-click or tap dropdown arrow to change tune."
          >
            <div className="relative flex items-center justify-center">
              {isPlaying ? (
                <Volume2 className="w-4 h-4 text-pink-300 animate-pulse" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
              {isPlaying && (
                <span className="absolute -top-1 -right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
                </span>
              )}
            </div>

            <span className="hidden sm:inline">
              {isPlaying ? (track === 'romantic' ? 'Soft Music' : 'Birthday Melody') : 'Music Off'}
            </span>

            <Music className={`w-3.5 h-3.5 ${isPlaying ? 'animate-bounce text-pink-300' : ''}`} />
          </button>

          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="ml-1 text-slate-400 hover:text-white p-0.5 rounded cursor-pointer"
            title="Choose Music Track"
          >
            ▾
          </button>
        </div>
      </div>
    </div>
  );
};
