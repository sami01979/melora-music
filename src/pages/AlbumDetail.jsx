import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function AlbumDetail() {
  const { albumid } = useParams();
  const [album, setAlbum] = useState(null);
  const [error, setError] = useState("");
  const [allMusics, setAllMusics] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadAlbum();
  }, [albumid]);

  function loadAlbum() {
    api
      .get(`/music/albums/${albumid}`)
      .then((res) => setAlbum(res.data.album))
      .catch((err) => setError(err.response?.data?.message || "Failed to load"));
  }

  const isOwner = album && user && album.createdBy === user.id;
  const canManage = isOwner || user?.role === "admin";

  async function handleDeleteAlbum() {
    if (!window.confirm("Delete this album?")) return;
    try {
      await api.delete(`/music/album/${albumid}`);
      navigate("/albums");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete album");
    }
  }

  async function handleRemoveSong(e, musicId) {
    e.preventDefault();
    e.stopPropagation();
    try {
      const res = await api.patch(`/music/album/${albumid}/remove-music`, { musicId });
      setAlbum(res.data.album);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to remove song");
    }
  }

  function openAddPanel() {
    setShowAdd(true);
    api
      .get("/music/")
      .then((res) => setAllMusics(res.data.musics || []))
      .catch((err) => setError(err.response?.data?.message || "Failed to load songs"));
  }

  async function handleAddSong(musicId) {
    try {
      const res = await api.patch(`/music/album/${albumid}/add-music`, { musics: [musicId] });
      setAlbum(res.data.album);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add song");
    }
  }

  if (error && !album) return <p className="mx-auto mt-8 max-w-2xl px-4 text-red-400">{error}</p>;
  if (!album) return <p className="mx-auto mt-8 max-w-2xl px-4 text-white">Loading...</p>;

  const currentIds = album.musics?.map((m) => m._id) || [];
  const availableToAdd = allMusics.filter((m) => !currentIds.includes(m._id));

  return (
    <div className="h-screen bg-linear-to-b from-teal-300 via-cyan-400 to-blue-500">
      <div className="pt-3 max-w-2xl px-4 text-white">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold font-manrope text-black pt-16">{album.title}</h2>
        {canManage && (
          <button
            onClick={handleDeleteAlbum}
            className="rounded-full bg-red-600 px-4 py-1.5 text-sm font-semibold hover:bg-red-700"
          >
            Delete Album
          </button>
        )}
      </div>

      {error && <p className="mb-4 text-red-400">{error}</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-2 border-black p-2 rounded-xl">
        {album.musics?.map((m, index) => (
          <Link
            key={m._id}
            to={`/music/${m._id}`}
            state={{ musics: album.musics, index }}
            className="active:opacity-70 transition"
          >
            <div className="flex flex-row items-center gap-3.5 rounded-lg text-black font-manrope  px-3">
              <img
                src={m.coverUrl}
                alt=""
                className="h-16 w-16 object-cover rounded-2xl shrink-0"
              />
              <div className="flex flex-col leading-relaxed flex-1 min-w-0">
                <p className="font-semibold leading-5">{m.title}</p>
                <p className="text-sm text-gray-700 truncate">{m.artist}</p>
              </div>
              {canManage && (
                <button
                  onClick={(e) => handleRemoveSong(e, m._id)}
                  className="shrink-0 text-xs bg-red-600 text-white active:scale-95 active:bg-red-800 hover:bg-red-950 rounded-4xl px-3 py-2"
                >
                  Remove
                </button>
              )}
            </div>
          </Link>
        ))}
      </div>

      {canManage && (
        <div className="mt-8">
          {!showAdd ? (
            <button
              onClick={openAddPanel}
              className="rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-black hover:bg-green-400"
            >
              + Add Music
            </button>
          ) : (
            <div className="rounded-md border border-neutral-700 p-3">
              <p className="mb-2 text-xl font-medium font-manrope text-black">Pick a song to add</p>
              <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                {availableToAdd.length === 0 && (
                  <p className="text-md text-black">Nothing left to add</p>
                )}
                {availableToAdd.map((m) => (
                  <div
                    key={m._id}
                    className="flex items-center justify-between rounded-md px-2 py-1.5 hover:bg-neutral-800"
                  >
                    <span className="text-lg font-manrope text-gray-900">
                      {m.title} <span className="text-md font-manrope text-gray-700">— {m.artist}</span>
                    </span>
                    <button
                      onClick={() => handleAddSong(m._id)}
                      className="text-sm  bg-emerald-500 rounded-4xl px-3 py-1"
                    >
                      Add
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowAdd(false)}
                className="mt-3 text-md text-gray-800 font-medium font-manrope bg-amber-200 rounded-4xl px-3 py-2 hover:text-white"
              >
                Close
              </button>
            </div>
          )}
        </div>
      )}
    </div>
    </div>
  );
}