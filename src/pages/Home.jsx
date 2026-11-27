import { useState } from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContextData } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const songs = [
  {
    id: 1,
    title: "Midnight Pulse",
    artist: "Neon Architects",
    duration: "3:42",
    category: "Synthwave",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600",
  },
  {
    id: 2,
    title: "Ethereal Silence",
    artist: "Luna Thorne",
    duration: "4:15",
    category: "Acoustic",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600",
  },
  {
    id: 3,
    title: "Glitch Horizon",
    artist: "System.Void",
    duration: "2:58",
    category: "Electronic",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600",
  },
  {
    id: 4,
    title: "Velvet Echoes",
    artist: "The Dreamers",
    duration: "5:12",
    category: "Dream Pop",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600",
  },
];

const Home = () => {
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [showProfile, setShowProfile] = useState(false);
  const { logoutUser } = useContext(AuthContextData);
  const navigate = useNavigate();

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleLogout = () => {
  logoutUser();
  setShowProfile(false);
  navigate("/Login");
};

  const filteredSongs = songs.filter((song) =>
    `${song.title} ${song.artist} ${song.category}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-[#101010] text-white">
      {/* NAVBAR */}
      <nav className="w-full border-b border-white/10 bg-[#101010]">
        <div className="max-w-[1500px] mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-purple-300">
            MusicHub
          </Link>

          <div className="hidden sm:flex items-center gap-8 text-sm">
            <Link
              to="/"
              className="text-purple-300 border-b-2 border-purple-300 pb-1"
            >
              Home
            </Link>

            <a
              href="#search"
              className="text-gray-300 hover:text-purple-300 transition"
            >
              Search
            </a>

            <Link
              to="/favorite"
              className="text-gray-300 hover:text-purple-300 transition"
            >
              Favorites
            </Link>
          </div>

          <div className="flex items-center gap-4 sm:gap-5">
            <button
              className="text-gray-300 hover:text-purple-300 transition"
              aria-label="Notifications"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                <path d="M10 21h4" />
              </svg>
            </button>

            {/* PROFILE */}
            <div className="relative">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="w-10 h-10 rounded-full overflow-hidden border-2 border-purple-300/50 hover:border-purple-300 transition"
                aria-label="Profile menu"
              >
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </button>

              {/* PROFILE DROPDOWN */}
              {showProfile && (
                <div className="absolute right-0 top-14 w-[260px] max-w-[calc(100vw-40px)] bg-[#1c1c22] border border-white/10 rounded-xl shadow-2xl p-4 z-50">
                  <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                      alt="User"
                      className="w-11 h-11 rounded-full object-cover"
                    />

                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm truncate">
                        MusicHub User
                      </h3>
                      <p className="text-xs text-gray-400 truncate">
                        user@example.com
                      </p>
                    </div>
                  </div>

                  <div className="py-3 space-y-1">
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 hover:text-purple-300 transition text-sm text-left">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        viewBox="0 0 24 24"
                      >
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21a8 8 0 0 1 16 0" />
                      </svg>
                      My Profile
                    </button>

                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 hover:text-purple-300 transition text-sm text-left">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        viewBox="0 0 24 24"
                      >
                        <circle cx="12" cy="12" r="3" />
                        <path d="m19.4 15 .1.1 1.4 1.1-1.5 2.6-1.7-.7a8 8 0 0 1-1.5.9l-.3 1.8h-3l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.7-1.5-2.6 1.4-1.1a8 8 0 0 1 0-1.8l-1.4-1.1 1.5-2.6 1.7.7a8 8 0 0 1 1.5-.9l.3-1.8h3l.3 1.8a8 8 0 0 1 1.5.9l1.7-.7 1.5 2.6-1.4 1.1a8 8 0 0 1 0 1.8Z" />
                      </svg>
                      Settings
                    </button>
                  </div>

                  <div className="border-t border-white/10 pt-3">
                    <button onClick={handleLogout}
                     className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 transition text-sm font-semibold text-left">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                      >
                        <path d="M10 17l5-5-5-5" />
                        <path d="M15 12H3" />
                        <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
                      </svg>
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        <div className="sm:hidden flex justify-center gap-9 pb-4 text-sm">
          <Link to="/" className="text-purple-300">
            Home
          </Link>
          <a href="#search" className="text-gray-300">
            Search
          </a>
          <Link to="/favorite" className="text-gray-300">
            Favorites
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-[470px] sm:min-h-[540px] lg:min-h-[590px] flex items-center justify-center px-5 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(126,34,206,0.16),_transparent_65%)] pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl w-full">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Discover Your <span className="text-purple-300">Next Favorite</span>{" "}
            Song
          </h1>

          <p className="text-gray-300 text-sm sm:text-base md:text-lg mt-5 leading-relaxed max-w-2xl mx-auto">
            Stream millions of tracks and support your favorite artists with
            high-fidelity audio and personalized recommendations.
          </p>

          {/* SEARCH */}
          <div
            id="search"
            className="mt-8 max-w-[520px] mx-auto flex items-center gap-4 bg-[#202024] border border-white/10 rounded-full px-5 py-4 focus-within:border-purple-400 transition"
          >
            <svg
              className="w-5 h-5 shrink-0 text-gray-300"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>

            <input
              type="text"
              placeholder="Search by song, artist, or album..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
            />
          </div>
        </div>
      </section>

      {/* TRENDING SONGS */}
      <section className="max-w-[1500px] mx-auto px-5 sm:px-8 pb-16">
        <div className="flex items-center justify-between mb-7">
          <h2 className="text-xl sm:text-2xl font-bold">Trending Songs</h2>

          <Link
            to="/favorite"
            className="text-purple-300 text-sm hover:text-purple-200 transition"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredSongs.map((song) => (
            <div
              key={song.id}
              className="bg-[#1b1b1b] border border-white/5 rounded-xl p-3 hover:border-purple-500/40 transition group"
            >
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <img
                  src={song.image}
                  alt={song.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />

                <button
                  onClick={() => toggleFavorite(song.id)}
                  aria-label="Toggle favorite"
                  className="absolute top-3 right-3 bg-black/60 rounded-full p-2 hover:bg-purple-600 transition"
                >
                  <svg
                    className={`w-5 h-5 ${
                      favorites.includes(song.id)
                        ? "fill-purple-300 text-purple-300"
                        : "text-white"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                  </svg>
                </button>
              </div>

              <div className="mt-4">
                <div className="flex justify-between items-center gap-2">
                  <h3 className="font-semibold text-sm sm:text-base truncate">
                    {song.title}
                  </h3>

                  <span className="text-xs text-gray-400 shrink-0">
                    {song.duration}
                  </span>
                </div>

                <p className="text-gray-400 text-sm mt-1">{song.artist}</p>

                <span className="inline-block mt-3 px-2.5 py-1 rounded-full bg-purple-300/15 text-purple-300 text-[10px] uppercase tracking-wider">
                  {song.category}
                </span>
              </div>
            </div>
          ))}

          {filteredSongs.length === 0 && (
            <p className="text-gray-400 col-span-full text-center py-10">
              No songs found.
            </p>
          )}
        </div>
      </section>

      {/* PREMIUM BANNER */}
      <section className="max-w-[1500px] mx-auto px-5 sm:px-8 pb-20">
        <div className="bg-[#1b1b1b] border border-white/10 rounded-2xl px-7 py-12 sm:px-12 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-lg text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
              Support the creators you love with MusicHub Premium.
            </h2>

            <p className="text-gray-400 text-sm mt-5 leading-relaxed">
              Get ad-free listening, offline downloads, and higher quality audio
              while giving back to your favorite artists.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-6">
              <button className="px-7 py-3 rounded-full bg-purple-300 text-purple-950 font-bold text-sm hover:bg-purple-200 transition">
                Go Premium
              </button>

              <button className="px-7 py-3 rounded-full border border-white/20 text-white font-semibold text-sm hover:bg-white/10 transition">
                Learn More
              </button>
            </div>
          </div>

          <div className="w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-purple-400/10 flex items-center justify-center shrink-0">
            <div className="w-28 h-28 sm:w-36 sm:h-36 border-[9px] border-purple-300 rounded-full flex items-center justify-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 border-[9px] border-purple-300 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-purple-300"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="max-w-[1500px] mx-auto px-5 sm:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5">
            <h2 className="text-xl font-bold">MusicHub</h2>

            <p className="text-gray-400 text-xs text-center">
              © 2024 MusicHub Inc. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-gray-400 text-xs underline">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookies</a>
            <a href="#">Help Center</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
