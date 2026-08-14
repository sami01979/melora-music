import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function CreateAlbum() {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [musicIds, setMusicIds] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const musics = musicIds.split(",").map((id) => id.trim()).filter(Boolean);
    try {
      await api.post("/music/album", { title, artist, musics });
      navigate("/albums");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create album");
    }
  }

  return (
    <div className="mx-auto mt-16 max-w-sm px-4 text-white">
      <h2 className="mb-6 text-2xl font-bold">Create Album</h2>
      {error && <p className="mb-4 text-sm text-red-400">{error}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          placeholder="Album title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 focus:border-green-500 focus:outline-none"
        />
        <input
          placeholder="Artist"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          required
          className="rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 focus:border-green-500 focus:outline-none"
        />
        <input
          placeholder="Music IDs, comma separated"
          value={musicIds}
          onChange={(e) => setMusicIds(e.target.value)}
          className="rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 focus:border-green-500 focus:outline-none"
        />
        <button
          type="submit"
          className="mt-2 rounded-full bg-green-500 py-2 font-semibold text-black hover:bg-green-400"
        >
          Create Album
        </button>
      </form>
    </div>
  );
}