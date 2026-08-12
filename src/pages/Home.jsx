import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Searchbar from "../components/Searchbar";

export default function Home() {
  const [musics, setMusics] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/music/")
      .then((res) => setMusics(res.data.musics))
      .catch((err) => setError(err.response?.data?.message || "Failed to load"));
  }, []);

  return (
    <div className="mx-auto h-screen max-w-4xl px-4 bg-linear-to-b from-blue-100 via-lime-300 to-purple-500 text-white overflow-x-auto">
      <Searchbar />
      <h2 className="mb-6 text-2xl font-bold font-manrope text-black">Browse Music</h2>
      {error && <p className="text-red-400">{error}</p>}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {musics.map((m, index) => (
          <Link
            key={m._id}
            to={`/music/${m._id}`}
            state={{ musics, index }}
            className="active:opacity-70 transition"
          >
            <div className="flex flex-row gap-3.5">
              <img
                src="https://plus.unsplash.com/premium_photo-1786075003787-58e5ab1f83f1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2fHx8ZW58MHx8fHx8"
                alt=""
                className="h-16 w-18 object-cover rounded-2xl"
              />
              <div className="flex items-center flex-col leading-relaxed">
                <p className="font-semibold font-manrope text-lg text-black">{m.title}</p>
                <p className="text-md font-manrope text-black">{m.artist?.username}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <h1>Albums</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2"></div>
    </div>
  );
}