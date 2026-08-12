import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function Albums() {
  const [albums, setAlbums] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/music/albums")
      .then((res) => setAlbums(res.data.albums))
      .catch((err) => setError(err.response?.data?.message || "Failed to load"));
  }, []);

  return (
    <div className="mx-auto mt-8 max-w-2xl px-4 text-white">
      <h2 className="mb-6 text-2xl font-bold">Albums</h2>
      {error && <p className="text-red-400">{error}</p>}
      <ul className="flex flex-col gap-2">
        {albums.map((a) => (
          <li key={a.id ?? a._id} className="rounded-lg bg-neutral-900 px-4 py-3">
            <Link to={`/albums/${a.id ?? a._id}`} className="font-semibold hover:text-green-400">
              {a.title}
            </Link>
            <span className="text-neutral-400"> — {a.artist?.username}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}