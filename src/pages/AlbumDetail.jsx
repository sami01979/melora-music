import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

export default function AlbumDetail() {
  const { albumid } = useParams();
  const [album, setAlbum] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/music/albums/${albumid}`)
      .then((res) => setAlbum(res.data.album))
      .catch((err) => setError(err.response?.data?.message || "Failed to load"));
  }, [albumid]);

  if (error) return <p className="mx-auto mt-8 max-w-2xl px-4 text-red-400">{error}</p>;
  if (!album) return <p className="mx-auto mt-8 max-w-2xl px-4 text-white">Loading...</p>;

  return (
    <div className="mx-auto mt-8 max-w-2xl px-4 text-white">
      <h2 className="text-2xl font-bold">{album.title}</h2>
      <p className="mb-6 text-neutral-400">By {album.artist?.username}</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {album.musics?.map((m) => (
          <div key={m._id} className="rounded-lg bg-neutral-900 p-4">
            <p className="font-semibold">{m.title}</p>
            <audio controls src={m.url} className="mt-3 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}