import { createContext, useContext, useRef, useState, useEffect, useCallback } from "react";

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const audioRef = useRef(null);
  const [musics, setMusics] = useState([]);
  const [index, setIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isShuffled, setIsShuffled] = useState(false);
  const [isRepeating, setIsRepeating] = useState(false);

  const music = index !== null ? musics[index] : null;
  const hasPrev = musics.length > 0 && index > 0;
  const hasNext = musics.length > 0 && index < musics.length - 1;

  const playTrack = useCallback((list, i) => {
    setMusics(list);
    setIndex(i);
  }, []);

  const next = useCallback(() => {
    if (hasNext) setIndex((i) => i + 1);
    else if (isShuffled && musics.length) setIndex(Math.floor(Math.random() * musics.length));
  }, [hasNext, isShuffled, musics.length]);

  const prev = useCallback(() => {
    if (hasPrev) setIndex((i) => i - 1);
  }, [hasPrev]);

  const togglePlay = useCallback(() => setIsPlaying((v) => !v), []);

  // play/pause
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  // load new track
  useEffect(() => {
    const audio = audioRef.current;
    if (!music?.url || !audio) return;
    setProgress(0);
    audio.src = music.url;
    audio.load();
    audio.play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [music?.url]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  function handleTimeUpdate() {
    setProgress(audioRef.current.currentTime);
  }

  function handleLoadedMetadata() {
    setDuration(audioRef.current.duration);
  }

  function handleEnded() {
    if (isRepeating) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    } else if (hasNext) {
      next();
    } else {
      setIsPlaying(false);
    }
  }

  function seek(time) {
    if (!audioRef.current) return;
    audioRef.current.currentTime = time;
    setProgress(time);
  }

  const value = {
    musics, index, music,
    isPlaying, progress, duration, volume, isShuffled, isRepeating,
    hasPrev, hasNext,
    playTrack, next, prev, togglePlay, seek,
    setVolume, setIsShuffled, setIsRepeating,
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}