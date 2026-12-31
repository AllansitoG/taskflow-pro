import { useEffect, useRef, useState } from 'react';

interface LofiTrack {
  id: string;
  title: string;
  url: string;
}

const TRACKS: LofiTrack[] = [
  {
    id: 'study-beats',
    title: 'Late Night Study',
    url: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3',
  },
  {
    id: 'chill-rain',
    title: 'Chill Focus',
    url: 'https://cdn.pixabay.com/download/audio/2022/10/25/audio_946b0939c8.mp3?filename=good-night-160166.mp3',
  },
];

export function LofiPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);
  const [error, setError] = useState<string | null>(null);

  const currentTrack = TRACKS[trackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.src = currentTrack.url;
    audio.load();
    setError(null);

    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
        setError('No se pudo reproducir el audio');
      });
    }
  }, [currentTrack.url, isPlaying]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setError(null);
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setError('Revisa el enlace o el audio del navegador');
    }
  };

  const nextTrack = () => {
    setTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-3 rounded-2xl border border-slate-300 bg-white/95 px-4 py-2.5 text-slate-900 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-100">
      <audio ref={audioRef} loop preload="none" />

      <button
        type="button"
        onClick={togglePlay}
        className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
      >
        {isPlaying ? 'Pausar' : 'Lo-Fi'}
      </button>

      <div className="min-w-[110px] leading-tight">
        <p className="text-xs font-semibold">{currentTrack.title}</p>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {error ?? (isPlaying ? 'Reproduciendo' : 'En pausa')}
        </p>
      </div>

      <button
        type="button"
        onClick={nextTrack}
        className="rounded-lg border border-slate-300 px-2 py-1 text-xs transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        title="Siguiente pista"
      >
        Next
      </button>

      <input
        type="range"
        min={0}
        max={1}
        step={0.05}
        value={volume}
        onChange={(e) => setVolume(Number(e.target.value))}
        aria-label="Volumen lo-fi"
        className="h-1.5 w-16 cursor-pointer accent-indigo-600"
      />
    </div>
  );
}
