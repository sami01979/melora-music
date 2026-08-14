import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Searchbar from "../components/Searchbar";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const [musics, setMusics] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    api
      .get("/music/")
      .then((res) => setMusics(res.data.musics || []))
      .catch((err) => setError(err.response?.data?.message || "Failed to load"));
  }, []);

  async function handleDelete(e, id) {
    e.preventDefault();
    e.stopPropagation();
    if (!window.confirm("Delete this track?")) return;
    try {
      await api.delete(`/music/${id}`);
      setMusics((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete");
    }
  }

  const filteredMusics = musics.filter((m) => {
    const q = search.toLowerCase();
    return (
      m.title?.toLowerCase().includes(q) ||
      m.artist?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto h-screen max-w-4xl px-4 bg-linear-to-b from-blue-100 via-lime-300 to-purple-500 text-white overflow-x-auto">
      <Searchbar value={search} onChange={(e) => setSearch(e.target.value)} />
      <h2 className="mb-6 text-2xl font-bold font-manrope text-black">Browse Music</h2>
      {error && <p className="text-red-400">{error}</p>}
      {filteredMusics.length === 0 && !error && (
        <p className="text-black">No tracks found.</p>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {filteredMusics.map((m) => {
          const index = musics.indexOf(m);
          return (
            <Link
              key={m._id}
              to={`/music/${m._id}`}
              state={{ musics, index }}
              className="active:opacity-70 transition relative"
            >
              <div className="flex flex-row gap-3.5">
                <img
                  src="https://plus.unsplash.com/premium_photo-1786075003787-58e5ab1f83f1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2fHx8ZW58MHx8fHx8"
                  alt=""
                  className="h-16 w-18 object-cover rounded-2xl"
                />
                <div className="flex items-start flex-col leading-relaxed">
                  <p className="font-semibold font-manrope text-lg text-black">{m.title}</p>
                  <p className="text-md font-manrope text-black">{m.artist}</p>
                </div>
                {user?.role === "admin" && (
                  <button
                    onClick={(e) => handleDelete(e, m._id)}
                    className="ml-auto text-red-600 hover:text-red-800 text-sm font-semibold"
                  >
                    Delete
                  </button>
                )}
              </div>
            </Link>
          );
        })}
      </div>
      <h1>Albums</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2"></div>
    </div>
  );
}