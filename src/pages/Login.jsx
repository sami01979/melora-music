import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const isEmail = form.identifier.includes("@");
    const payload = {
      password: form.password,
      ...(isEmail ? { email: form.identifier } : { username: form.identifier }),
    };
    try {
      const res = await api.post("/auth/login", payload);
      login(res.data.user, res.data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  }

  return (
    <div className="mx-auto mt-16 max-w-sm px-4 text-white">
      <h2 className="mb-6 text-2xl font-bold">Log in</h2>
      {error && <p className="mb-4 text-sm text-red-400">{error}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          name="identifier"
          placeholder="Username or Email"
          value={form.identifier}
          onChange={handleChange}
          required
          className="rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 focus:border-green-500 focus:outline-none"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          className="rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 focus:border-green-500 focus:outline-none"
        />
        <button
          type="submit"
          className="mt-2 rounded-full bg-green-500 py-2 font-semibold text-black hover:bg-green-400"
        >
          Login
        </button>
      </form>
      <p className="mt-4 text-sm text-neutral-400 text-center">
        New here?{" "}
        <Link to="/register" className="text-green-500 hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}