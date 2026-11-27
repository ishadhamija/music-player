
import { Link } from "react-router-dom";

const currentSong = {
  title: "Midnight Pulse",
  artist: "Solar Echoes",
  category: "Synthwave",
  year: "2024",
  duration: "4:28",
  cover:
    "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900",
  album: "Void Melodies",
  albumArtist: "Aethel",
};

const relatedSongs = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "Solar Echoes",
    duration: "3:52",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400",
  },
  {
    id: 2,
    title: "After Dark",
    artist: "Luna Thorne",
    duration: "4:10",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400",
  },
  {
    id: 3,
    title: "Lost Signals",
    artist: "The Midnight",
    duration: "3:36",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
  },
];

const Library = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0b0b0e] pb-28 text-white">

      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[76px] flex-col items-center border-r border-white/[0.07] bg-[#0e0e12] py-7 md:flex">
        <Link
          to="/"
          className="mb-14 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-xl font-bold shadow-lg shadow-violet-900/30"
        >
          M
        </Link>

        <nav className="flex flex-col items-center gap-5">
          <Link
            to="/"
            title="Home"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-xl text-gray-500 transition hover:bg-white/[0.06] hover:text-white"
          >
            ⌂
          </Link>

          <Link
            to="/#search"
            title="Search"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-xl text-gray-500 transition hover:bg-white/[0.06] hover:text-white"
          >
            ⌕
          </Link>

          <Link
            to="/favorite"
            title="Favorites"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-xl text-gray-500 transition hover:bg-white/[0.06] hover:text-white"
          >
            ♡
          </Link>

          <div className="my-2 h-px w-8 bg-white/10" />

          <Link
            to="/library"
            title="Library"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-xl text-violet-400"
          >
            ▤
          </Link>
        </nav>

        <div className="mt-auto">
          <button
            title="Settings"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-xl text-gray-500 transition hover:bg-white/[0.06] hover:text-white"
          >
            ⚙
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="mx-auto max-w-[1500px] px-5 pt-6 sm:px-8 md:ml-[76px] md:px-10 lg:px-14">

        {/* Top Header */}
        <header className="mb-10 flex items-center justify-between border-b border-white/[0.07] pb-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-violet-400">
              MusicHub
            </p>
            <h1 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
              Your Library
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:border-violet-500/50 hover:text-white"
            >
              Explore music
            </Link>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 text-sm font-semibold">
              M
            </div>
          </div>
        </header>

        {/* Mobile Navigation */}
        <nav className="mb-8 flex items-center gap-6 overflow-x-auto border-b border-white/[0.07] pb-4 text-sm text-gray-500 md:hidden">
          <Link to="/" className="shrink-0 hover:text-white">Home</Link>
          <Link to="/favorite" className="shrink-0 hover:text-white">Favorites</Link>
          <Link to="/library" className="shrink-0 text-violet-400">Library</Link>
        </nav>

        {/* Song Overview */}
        <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[340px_1fr] lg:gap-14">

          {/* Cover */}
          <div className="mx-auto w-full max-w-[340px]">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#17171d] shadow-2xl shadow-black/40">
              <img
                src={currentSong.cover}
                alt={currentSong.title}
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>

          {/* Song Information */}
          <div className="flex flex-col justify-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
              Now viewing · Track
            </p>

            <h2 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {currentSong.title}
            </h2>

            <p className="mt-4 text-lg text-gray-400">
              {currentSong.artist}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-gray-500">
              <span>{currentSong.album}</span>
              <span className="text-gray-700">•</span>
              <span>{currentSong.year}</span>
              <span className="text-gray-700">•</span>
              <span>{currentSong.category}</span>
              <span className="text-gray-700">•</span>
              <span>{currentSong.duration}</span>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button className="flex items-center gap-3 rounded-full bg-violet-600 px-8 py-3.5 text-sm font-semibold transition hover:bg-violet-500">
                <span className="text-lg">▶</span>
                Play song
              </button>

              <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-xl text-gray-400 transition hover:border-violet-500 hover:text-violet-400">
                ♡
              </button>

              <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-lg text-gray-400 transition hover:text-white">
                ⋯
              </button>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="my-14 h-px bg-white/[0.07]" />

        {/* Lyrics and About */}
        <section className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_0.8fr]">

          {/* Lyrics */}
          <div>
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
                  Words & meaning
                </p>
                <h3 className="mt-2 text-2xl font-semibold">Lyrics</h3>
              </div>
              <button className="text-sm text-gray-500 transition hover:text-white">
                View all
              </button>
            </div>

            <div className="space-y-5 text-lg leading-relaxed text-gray-400 sm:text-xl">
              <p>Underneath the midnight sky</p>
              <p>Where all the silent shadows lie</p>
              <p>We chase the lights that never fade</p>
              <p>Through every dream that we have made</p>

              <p className="pt-5 font-medium text-white">
                Feel the rhythm, feel the sound
              </p>
              <p className="text-white">
                Let the night take us around
              </p>
            </div>

            <p className="mt-7 text-xs text-gray-600">
              Demo lyrics · Replace with actual song lyrics
            </p>
          </div>

          {/* About */}
          <aside className="h-fit rounded-2xl border border-white/[0.07] bg-[#111116] p-6 sm:p-7">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
              Track details
            </p>
            <h3 className="mt-2 text-2xl font-semibold">About</h3>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              {currentSong.title} is a {currentSong.category} track by{" "}
              {currentSong.artist}, featured in the album{" "}
              {currentSong.album}.
            </p>

            <div className="mt-7 space-y-5">
              <div className="flex justify-between gap-4 border-b border-white/[0.07] pb-4">
                <span className="text-sm text-gray-500">Artist</span>
                <span className="text-sm text-gray-200">{currentSong.artist}</span>
              </div>

              <div className="flex justify-between gap-4 border-b border-white/[0.07] pb-4">
                <span className="text-sm text-gray-500">Album</span>
                <span className="text-sm text-gray-200">{currentSong.album}</span>
              </div>

              <div className="flex justify-between gap-4 border-b border-white/[0.07] pb-4">
                <span className="text-sm text-gray-500">Genre</span>
                <span className="text-sm text-gray-200">{currentSong.category}</span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-sm text-gray-500">Release year</span>
                <span className="text-sm text-gray-200">{currentSong.year}</span>
              </div>
            </div>
          </aside>
        </section>

        {/* Related Songs */}
        <section className="mt-16">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
                Keep listening
              </p>
              <h3 className="mt-2 text-2xl font-semibold">You might also like</h3>
            </div>
            <button className="text-sm text-gray-500 transition hover:text-white">
              See all
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {relatedSongs.map((song) => (
              <div
                key={song.id}
                className="group flex items-center gap-4 rounded-xl border border-white/[0.06] bg-[#111116] p-3 transition hover:border-violet-500/30 hover:bg-[#17171e]"
              >
                <img
                  src={song.image}
                  alt={song.title}
                  className="h-16 w-16 rounded-lg object-cover"
                />

                <div className="min-w-0 flex-1">
                  <h4 className="truncate font-medium text-gray-200 transition group-hover:text-white">
                    {song.title}
                  </h4>
                  <p className="mt-1 truncate text-sm text-gray-500">
                    {song.artist}
                  </p>
                </div>

                <span className="text-xs text-gray-500">{song.duration}</span>
                <button className="px-2 text-gray-400 transition hover:text-violet-400">
                  ▶
                </button>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Bottom Music Player */}
      <footer className="fixed bottom-0 left-0 z-50 w-full border-t border-white/10 bg-[#111116]/95 px-4 py-3 backdrop-blur-xl md:pl-[100px]">
        <div className="mx-auto flex max-w-[1500px] items-center gap-4">

          <div className="flex min-w-0 flex-1 items-center gap-3">
            <img
              src={currentSong.cover}
              alt=""
              className="h-11 w-11 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{currentSong.title}</p>
              <p className="truncate text-xs text-gray-500">{currentSong.artist}</p>
            </div>
            <button className="hidden text-lg text-gray-500 hover:text-violet-400 sm:block">
              ♡
            </button>
          </div>

          <div className="flex flex-1 flex-col items-center gap-2">
            <div className="flex items-center gap-5">
              <button className="hidden text-gray-500 hover:text-white sm:block">⏮</button>
              <button className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition hover:bg-violet-200">
                ▶
              </button>
              <button className="hidden text-gray-500 hover:text-white sm:block">⏭</button>
            </div>

            <div className="hidden w-full max-w-md items-center gap-3 sm:flex">
              <span className="text-[10px] text-gray-500">0:00</span>
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[35%] rounded-full bg-violet-500" />
              </div>
              <span className="text-[10px] text-gray-500">{currentSong.duration}</span>
            </div>
          </div>

          <div className="hidden flex-1 justify-end md:flex">
            <span className="text-sm text-gray-500">♫</span>
          </div>

        </div>
      </footer>
    </div>
  );
};

export default Library;
