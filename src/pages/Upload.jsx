import { useState } from "react";
import api from "../api/axios";

export default function Upload() {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [file, setFile] = useState(null);
  const [cover, setCover] = useState(null);
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    if (!file) return setMessage("Pick a music file first");
    if (!cover) return setMessage("Pick a cover image first");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("artist", artist);
    formData.append("music", file);
    formData.append("cover", cover);

    try {
      const res = await api.post("/music/upload", formData);
      setMessage(res.data.message);
      setTitle("");
      setArtist("");
      setFile(null);
      setCover(null);
    } catch (err) {
      setMessage(err.response?.data?.message || "Upload failed");
    }
  }

  return (
    <div className=" text-white bg-linear-to-b from-cyan-200 via-olive-600 to-green-800 h-screen">
      <div className="py-7 px-4 ">
        <h2 className="mb-6  text-2xl font-bold">Upload Music</h2>
      {message && <p className="mb-4 text-xl font-manrope font-medium text-green-700">{message}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="rounded-md border border-neutral-700 text-black font-manrope px-3 py-2 focus:border-green-500 focus:outline-none"
        />
        <input
          placeholder="Artist"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          required
          className="rounded-md border border-neutral-700 text-black font-manrope px-3 py-2 focus:border-green-500 focus:outline-none"
        />
        <label className="text-sm font-manrope">Music file</label>
        <input
          type="file"
          accept="audio/*"
          onChange={(e) => setFile(e.target.files[0])}
          required
          className="text-sm text-neutral-300 file:mr-3 file:rounded-full file:border-0 file:bg-green-500 file:px-4 file:py-2 file:font-semibold file:text-black"
        />
        <label className="text-sm font-manrope">Cover image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setCover(e.target.files[0])}
          required
          className="text-sm text-neutral-300 file:mr-3 file:rounded-full file:border-0 file:bg-green-500 file:px-4 file:py-2 file:font-semibold file:text-black"
        />
        <button
          type="submit"
          className="mt-2 rounded-full bg-green-500 py-2 font-semibold text-black hover:bg-green-400 active:scale-95 active:bg-green-700"
        >
          Upload
        </button>
      </form>
      </div>
    </div>
  );
}