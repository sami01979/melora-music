import { useState } from "react";
import api from "../api/axios";

export default function Upload() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    if (!file) return setMessage("Pick a file first");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("music", file);

    try {
      const res = await api.post("/music/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(res.data.message);
      setTitle("");
      setFile(null);
    } catch (err) {
      setMessage(err.response?.data?.message || "Upload failed");
    }
  }

  return (
    <div className="mx-auto mt-16 max-w-sm px-4 text-white">
      <h2 className="mb-6 text-2xl font-bold">Upload Music</h2>
      {message && <p className="mb-4 text-sm text-neutral-300">{message}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 focus:border-green-500 focus:outline-none"
        />
        <input
          type="file"
          accept="audio/*"
          onChange={(e) => setFile(e.target.files[0])}
          required
          className="text-sm text-neutral-300 file:mr-3 file:rounded-full file:border-0 file:bg-green-500 file:px-4 file:py-2 file:font-semibold file:text-black"
        />
        <button
          type="submit"
          className="mt-2 rounded-full bg-green-500 py-2 font-semibold text-black hover:bg-green-400"
        >
          Upload
        </button>
      </form>
    </div>
  );
}