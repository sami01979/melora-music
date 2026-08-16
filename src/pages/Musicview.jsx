import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import VolumeUpIcon from '@mui/icons-material/VolumeUp'
import VolumeDownIcon from '@mui/icons-material/VolumeDown'
import VolumeMuteIcon from '@mui/icons-material/VolumeMute'
import VolumeOffIcon from '@mui/icons-material/VolumeOff'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FavoriteIcon from '@mui/icons-material/Favorite'
import ShuffleIcon from '@mui/icons-material/Shuffle'
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import PauseIcon from '@mui/icons-material/Pause'
import SkipNextIcon from '@mui/icons-material/SkipNext'
import RepeatIcon from '@mui/icons-material/Repeat'
import { usePlayer } from '../context/PlayerContext'

const WAVEFORM = Array.from({ length: 40 }, (_, i) =>
  8 + Math.round(Math.abs(Math.sin(i * 0.7)) * 24)
)

const DEFAULT_COVER =
  'https://plus.unsplash.com/premium_vector-1727484894317-c0805a3c6ded?q=80&w=1121&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

const Musicview = () => {
  const navigate = useNavigate()
  const {
    music, isPlaying, progress, duration, volume, isShuffled, isRepeating,
    hasPrev, hasNext, togglePlay, next: handleNext, prev: handlePrev, seek,
    setVolume, setIsShuffled, setIsRepeating,
  } = usePlayer()

  const [isLiked, setIsLiked] = useState(false)
  const [showVolume, setShowVolume] = useState(false)

  // Keep the URL in sync with whatever track is actually playing
  useEffect(() => {
    if (music?._id) {
      navigate(`/music/${music._id}`, { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [music?._id])

  const title = music?.title || 'Music Name'
  const artist = music?.artist || 'Author name'
  const cover = music?.coverUrl || DEFAULT_COVER

  const percent = duration ? Math.min(100, (progress / duration) * 100) : 0

  function handleSeek(e) {
    if (!duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    const newTime = Math.max(0, Math.min(duration, ratio * duration))
    seek(newTime)
  }

  function toggleMute() {
    setVolume((v) => (v === 0 ? 1 : 0))
  }

  function VolumeIcon() {
    if (volume === 0) return <VolumeOffIcon className='scale-120' />
    if (volume < 0.5) return <VolumeMuteIcon className='scale-120' />
    return <VolumeUpIcon className='scale-120' />
  }

  if (!music) {
    return (
      <div className='h-screen flex items-center justify-center bg-linear-to-b from-blue-200 via-lime-400 to-cyan-500 text-white'>
        <p className='font-manrope'>
          No track selected.{' '}
          <button onClick={() => navigate('/')} className='underline'>
            Go back
          </button>
        </p>
      </div>
    )
  }

  return (
    <div className='h-screen bg-linear-to-b from-blue-200 via-lime-400 to-cyan-500 text-white flex flex-col'>
      <div className='flex items-center justify-between p-4 mt-7'>
        <button
          onClick={() => navigate(-1)}
          className='p-2 -m-2 rounded-full active:bg-white/20 transition'
          aria-label="Back"
        >
          <ChevronLeftIcon className='scale-150' />
        </button>
        <p className='font-manrope text-lg tracking-wide opacity-90'>Now Playing</p>
        <div className='relative'>
          <button
            onClick={() => setShowVolume((v) => !v)}
            className='p-2 -m-2 rounded-full active:bg-white/20 transition'
            aria-label="Volume"
          >
            <VolumeIcon />
          </button>
          {showVolume && (
            <>
              <div className='fixed inset-0 z-10' onClick={() => setShowVolume(false)} />
              <div className='absolute right-0 top-full mt-2 z-20 bg-black/70 backdrop-blur rounded-xl p-3 flex flex-col items-center gap-2 shadow-xl'>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className='h-24 w-1.5 accent-white appearance-none rounded-full cursor-pointer'
                  style={{
                    writingMode: 'vertical-lr',
                    direction: 'rtl',
                    background: `linear-gradient(to top, white ${volume * 100}%, rgba(255,255,255,0.3) ${volume * 100}%)`
                  }}
                />
                <button onClick={toggleMute} aria-label={volume === 0 ? 'Unmute' : 'Mute'}>
                  <VolumeIcon />
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className='flex items-center justify-center pt-3.5 flex-col px-8 mt-28'>
        <img
          src={cover}
          alt={title}
          className='h-56 w-56 sm:h-64 sm:w-64 md:h-72 md:w-72 rounded-2xl object-cover shadow-2xl shadow-black/40'
        />
      </div>

      <div className='flex items-center justify-between px-8 mt-6'>
        <div>
          <p className='text-2xl font-bold font-manrope'>{title}</p>
          <p className='text-sm font-manrope opacity-80 mt-1'>{artist}</p>
        </div>
        <button
          onClick={() => setIsLiked((v) => !v)}
          className='shrink-0 p-2 -m-2 rounded-full active:scale-90 active:bg-white/20 transition'
          aria-label={isLiked ? 'Unlike' : 'Like'}
        >
          {isLiked ? <FavoriteIcon className='text-red-500' /> : <FavoriteBorderIcon />}
        </button>
      </div>

      <div className='px-8 mt-6'>
        <div className='flex items-end gap-0.75 h-10 cursor-pointer' onClick={handleSeek}>
          {WAVEFORM.map((h, i) => {
            const barPercent = (i / WAVEFORM.length) * 100
            const played = barPercent <= percent
            return (
              <div
                key={i}
                className={`w-full rounded-full transition-colors ${played ? 'bg-white' : 'bg-white/30'}`}
                style={{ height: `${h}px` }}
              />
            )
          })}
        </div>
        <div className='flex justify-between text-xs font-manrope opacity-80 mt-2'>
          <span>{formatTime(progress)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className='flex items-center justify-between px-8 sm:px-10 mt-8'>
        <button
          onClick={() => setIsShuffled((v) => !v)}
          className={`p-2 rounded-full active:scale-90 transition ${isShuffled ? 'opacity-100' : 'opacity-70'}`}
          aria-label="Shuffle"
        >
          <ShuffleIcon className='scale-100 sm:scale-110' />
        </button>

        <button
          onClick={handlePrev}
          disabled={!hasPrev}
          className='p-2 rounded-full active:scale-90 transition disabled:opacity-40'
          aria-label="Previous"
        >
          <SkipPreviousIcon className='scale-125 sm:scale-150' />
        </button>

        <button
          onClick={togglePlay}
          className='h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-white text-lime-700 flex items-center justify-center shadow-lg active:scale-90 transition'
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <PauseIcon className='scale-125 sm:scale-150' /> : <PlayArrowIcon className='scale-125 sm:scale-150' />}
        </button>

        <button
          onClick={handleNext}
          disabled={!hasNext && !isShuffled}
          className='p-2 rounded-full active:scale-90 transition disabled:opacity-40'
          aria-label="Next"
        >
          <SkipNextIcon className='scale-125 sm:scale-150' />
        </button>

        <button
          onClick={() => setIsRepeating((v) => !v)}
          className={`p-2 rounded-full active:scale-90 transition ${isRepeating ? 'opacity-100' : 'opacity-70'}`}
          aria-label="Repeat"
        >
          <RepeatIcon className='scale-100 sm:scale-110' />
        </button>
      </div>
    </div>
  )
}

export default Musicview