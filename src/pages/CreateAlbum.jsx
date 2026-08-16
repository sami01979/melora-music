import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function CreateAlbum() {
  const [title, setTitle] = useState("");
  const [musics, setMusics] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/music/")
      .then((res) => setMusics(res.data.musics || []))
      .catch((err) => setError(err.response?.data?.message || "Failed to load songs"));
  }, []);

  function toggleSong(id) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (selectedIds.length === 0) {
      setError("Select at least one song");
      return;
    }
    try {
      await api.post("/music/album", { title, musics: selectedIds });
      navigate("/albums");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create album");
    }
  }

  return (
    <div className="h-screen flex justify-center bg-linear-to-b from-fuchsia-300 via-indigo-500 to-sky-600">
      <div className="pt-6 max-w-lg px-4 text-white">
      <h2 className="mb-6 text-2xl font-bold font-manrope text-black">Create Album</h2>
      {error && <p className="mb-4 text-sm text-red-400">{error}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          placeholder="Album title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="rounded-md border border-neutral-700 text-gray-900 px-3 py-2 focus:border-black focus:outline-none"
        />

        <p className="text-lg text-gray-800 font-medium mt-2">Select songs</p>
        <div className="flex flex-col gap-2 max-h-80 overflow-y-auto rounded-md border border-neutral-700 p-3">
          {musics.length === 0 && (
            <p className="text-sm text-black">No songs available</p>
          )}
          {musics.map((m) => (
            <label
              key={m._id}
              className="flex items-center gap-3 rounded-md px-2 py-1.5 hover:bg-neutral-800 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedIds.includes(m._id)}
                onChange={() => toggleSong(m._id)}
                className=" accent-green-500"
              />
              <span className="text-md text-black">
                {m.title} <span className="text-gray-700">— {m.artist}</span>
              </span>
            </label>
          ))}
        </div>

        <button
          type="submit"
          className="mt-2 rounded-full bg-emerald-500 py-2 font-semibold font-manrope active:scale-95 active:bg-emerald-900 text-black hover:bg-emerald-700"
        >
          Create Album
        </button>
      </form>
    </div>
    </div>
  );
}