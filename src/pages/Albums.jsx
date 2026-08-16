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

  const getCoverImage = (album) => album.musics?.[0]?.coverUrl || "/default-album.png";

  return (
    <div className="h-screen flex justify-center w-screen">
      <div className="h-full py-4 w-full px-4 text-white bg-linear-to-b from-green-300 via-cyan-400 to-emerald-500">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold font-manrope text-black pt-16">Albums</h2>
          <Link
            to="/create-album"
            className="rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-black hover:bg-green-400"
          >
            + Create Album
          </Link>
        </div>
        {error && <p className="text-red-400">{error}</p>}
        <ul className="flex flex-col gap-2 ">
          {albums.map((a) => (
            <li
              key={a.id ?? a._id}
              className="rounded-2xl px-8 py-3 border-2 border-black hover:scale-105 "
            >
              <Link
                to={`/albums/${a.id ?? a._id}`}
                className="flex items-center gap-3 font-semibold text-lg text-black"
              >
                <img
                  src={getCoverImage(a)}
                  alt={a.title}
                  className="h-16 w-16 rounded-lg object-cover "
                />
                {a.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}