import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Searchbar from "../components/Searchbar";
import { useAuth } from "../context/AuthContext";
import { usePlayer } from "../context/PlayerContext";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CloseIcon from '@mui/icons-material/Close';

export default function Home() {
  const [musics, setMusics] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeMusic, setActiveMusic] = useState(null);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });
  const [myAlbums, setMyAlbums] = useState([]);
  const [sidebarMessage, setSidebarMessage] = useState("");
  const { user } = useAuth();
  const { playTrack, music: currentMusic } = usePlayer();

  useEffect(() => {
    api
      .get("/music/")
      .then((res) => setMusics(res.data.musics || []))
      .catch((err) => setError(err.response?.data?.message || "Failed to load"));
  }, []);

  function openMenu(e, music) {
    e.preventDefault();
    e.stopPropagation();
    setSidebarMessage("");

    const rect = e.currentTarget.getBoundingClientRect();
    const menuWidth = 176;
    let left = rect.left - menuWidth + rect.width;
    if (left < 8) left = 8;
    if (left + menuWidth > window.innerWidth - 8) left = window.innerWidth - menuWidth - 8;
    setMenuPos({ top: rect.bottom + 4, left });

    setActiveMusic(music);
    api
      .get("/music/albums")
      .then((res) => {
        const owned = (res.data.albums || []).filter((a) => a.createdBy === user?.id);
        setMyAlbums(owned);
      })
      .catch(() => setMyAlbums([]));
  }

  function closeMenu() {
    setActiveMusic(null);
    setSidebarMessage("");
  }

  async function handleAddToPlaylist(albumId) {
    try {
      await api.patch(`/music/album/${albumId}/add-music`, { musics: [activeMusic._id] });
      setSidebarMessage("Added to playlist");
    } catch (err) {
      setSidebarMessage(err.response?.data?.message || "Failed to add");
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this track?")) return;
    try {
      await api.delete(`/music/${activeMusic._id}`);
      setMusics((prev) => prev.filter((m) => m._id !== activeMusic._id));
      closeMenu();
    } catch (err) {
      setSidebarMessage(err.response?.data?.message || "Failed to delete");
    }
  }

  const indexById = useMemo(() => {
    const map = new Map();
    musics.forEach((m, i) => map.set(m._id, i));
    return map;
  }, [musics]);

  const filteredMusics = musics.filter((m) => {
    const q = search.toLowerCase();
    return (
      m.title?.toLowerCase().includes(q) ||
      m.artist?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto min-h-full max-w-4xl px-4 pb-20 bg-linear-to-b from-blue-100 via-lime-300 to-purple-500 text-white md:max-w-6xl md:px-10 md:pt-6 lg:max-w-7xl lg:px-16">
      <div className="md:sticky md:top-0 md:z-20 md:bg-linear-to-b md:from-blue-100 md:via-lime-300/95 md:to-transparent md:pb-4 md:backdrop-blur-sm">
        <Searchbar value={search} onChange={(e) => setSearch(e.target.value)} />
        <h2 className="mb-6 text-2xl font-bold font-manrope text-black md:text-3xl">Browse Music</h2>
      </div>
      {error && <p className="text-red-400">{error}</p>}
      {filteredMusics.length === 0 && !error && (
        <p className="text-black">No tracks found.</p>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5 lg:grid-cols-4 lg:gap-6">
        {filteredMusics.map((m) => {
          const index = indexById.get(m._id);
          const isCurrent = currentMusic?._id === m._id;
          return (
            <Link
              key={m._id}
              to={`/music/${m._id}`}
              onClick={() => playTrack(musics, index)}
              className={`active:opacity-70 transition relative md:rounded-2xl md:bg-white/15 md:p-3 md:backdrop-blur-sm md:hover:bg-white/25 md:hover:-translate-y-0.5 md:transition-all ${isCurrent ? "opacity-80 md:bg-white/30" : ""}`}
            >
              <div className="flex flex-row items-center gap-3.5 md:flex-col md:items-stretch md:gap-0">
                <img
                  src={m.coverUrl}
                  alt=""
                  loading="lazy"
                  className="h-16 w-18 object-cover rounded-2xl md:h-auto md:w-full md:aspect-square md:rounded-xl md:shadow-lg"
                />
                <div className="flex items-start flex-col leading-relaxed flex-1 min-w-0 md:mt-3 md:w-full">
                  <p className="font-semibold font-manrope text-lg text-black truncate md:text-base">{m.title}</p>
                  <p className="text-md font-manrope text-black truncate md:text-sm md:opacity-70">{m.artist}</p>
                </div>
                <button
                  onClick={(e) => openMenu(e, m)}
                  className="shrink-0 text-black md:absolute md:top-4 md:right-4 md:rounded-full md:bg-black/20 md:p-1 md:opacity-0 md:group-hover:opacity-100"
                  aria-label="More options"
                >
                  <MoreVertIcon />
                </button>
              </div>
            </Link>
          );
        })}
      </div>

      {activeMusic && (
        <>
          <div className="fixed inset-0 z-40" onClick={closeMenu} />
          <div
            className="fixed z-50 w-44 bg-neutral-900 text-white p-2.5 flex flex-col gap-2.5 shadow-xl text-sm rounded-lg border border-neutral-700"
            style={{ top: menuPos.top, left: menuPos.left }}
          >
            <div className="flex items-center justify-between">
              <p className="font-semibold truncate text-xs">{activeMusic.title}</p>
              <button onClick={closeMenu} aria-label="Close">
                <CloseIcon fontSize="small" />
              </button>
            </div>

            {sidebarMessage && (
              <p className="text-xs text-green-400">{sidebarMessage}</p>
            )}

            <div>
              <p className="mb-1 text-xs text-neutral-400">Add to Playlist</p>
              <div className="flex flex-col gap-0.5 max-h-40 overflow-y-auto">
                {myAlbums.length === 0 && (
                  <p className="text-xs text-neutral-500">No playlists yet</p>
                )}
                {myAlbums.map((a) => (
                  <button
                    key={a.id ?? a._id}
                    onClick={() => handleAddToPlaylist(a.id ?? a._id)}
                    className="text-left rounded-md px-1.5 py-1 hover:bg-neutral-800 text-xs truncate"
                  >
                    {a.title}
                  </button>
                ))}
              </div>
            </div>

            {user?.role === "admin" && (
              <button
                onClick={handleDelete}
                className="rounded-full bg-red-600 py-1.5 text-xs font-semibold hover:bg-red-700"
              >
                Delete Song
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}