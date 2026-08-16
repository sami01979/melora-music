import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { PlayerProvider } from "./context/PlayerContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import MiniPlayer from "./components/MiniPlayer";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import Albums from "./pages/Albums";
import AlbumDetail from "./pages/AlbumDetail";
import CreateAlbum from "./pages/CreateAlbum";
import Musicview from "./pages/Musicview";

function AppLayout() {
  const location = useLocation();
  const hideNavbar = location.pathname.startsWith("/music/");

  return (
    <div
      className="flex flex-col overflow-x-hidden"
      style={{ height: "100dvh" }}
    >
      {!hideNavbar && <Navbar />}
      <div
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/"
            element={
              <ProtectedRoute roles={["user", "admin"]}>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="/upload"
            element={
              <ProtectedRoute roles={["admin"]}>
                <Upload />
              </ProtectedRoute>
            }
          />
          <Route
            path="/albums"
            element={
              <ProtectedRoute roles={["user", "admin"]}>
                <Albums />
              </ProtectedRoute>
            }
          />
          <Route
            path="/albums/:albumid"
            element={
              <ProtectedRoute roles={["user", "admin"]}>
                <AlbumDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create-album"
            element={
              <ProtectedRoute roles={["user", "admin"]}>
                <CreateAlbum />
              </ProtectedRoute>
            }
          />
          <Route
            path="/music/:musicId"
            element={
              <ProtectedRoute roles={["user", "admin"]}>
                <Musicview />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
      {!hideNavbar && <MiniPlayer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PlayerProvider>
          <AppLayout />
        </PlayerProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}