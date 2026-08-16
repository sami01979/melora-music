import { useNavigate } from "react-router-dom";
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import { usePlayer } from "../context/PlayerContext";

const DEFAULT_COVER =
  "https://plus.unsplash.com/premium_vector-1727484894317-c0805a3c6ded?q=80&w=1121&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

export default function MiniPlayer() {
  const { music, isPlaying, togglePlay } = usePlayer();
  const navigate = useNavigate();

  if (!music) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-30 bg-neutral-900/95 backdrop-blur text-white border-t border-neutral-700 cursor-pointer"
      onClick={() => navigate(`/music/${music._id}`)}
    >
      <div className="mx-auto max-w-4xl flex items-center gap-3 px-4 py-2">
        <img
          src={music.coverUrl || DEFAULT_COVER}
          alt=""
          className="h-14 w-14 rounded-lg object-cover shrink-0"
        />
        <div className="flex-1 min-w-0">
          <p className="text-md font-semibold font-manrope truncate">{music.title}</p>
          <p className="text-base opacity-70 truncate">{music.artist}</p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            togglePlay();
          }}
          className="shrink-0 h-9 w-9 rounded-full bg-white text-black flex items-center justify-center active:scale-90 transition"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <PauseIcon fontSize="small" /> : <PlayArrowIcon fontSize="small" />}
        </button>
      </div>
    </div>
  );
}