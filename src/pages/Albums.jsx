import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function Albums() {
  const [albums, setAlbums] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/music/albums")
      .then((res) => setAlbums(res.data.albums || []))
      .catch((err) => setError(err.response?.data?.message || "Failed to load"));
  }, []);

  return (
    <div className="mx-auto mt-8 max-w-2xl px-4 text-white">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Albums</h2>
        <Link
          to="/create-album"
          className="rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-black hover:bg-green-400"
        >
          + Create Album
        </Link>
      </div>
      {error && <p className="text-red-400">{error}</p>}
      <ul className="flex flex-col gap-2">
        {albums.map((a) => (
          <li key={a.id ?? a._id} className="rounded-lg bg-neutral-900 px-4 py-3">
            <Link to={`/albums/${a.id ?? a._id}`} className="font-semibold hover:text-green-400">
              {a.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}