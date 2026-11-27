import { KeyIcon, LogoMark } from './Icons';

export function MissingKey() {
  return (
    <div className="flex min-h-[100dvh] w-full items-center justify-center bg-[#0a0a0a] px-4 py-10 text-[#f5f5f5]">
      <div className="w-full max-w-lg rounded-[32px] border border-white/10 bg-[#141414] p-7 shadow-2xl sm:p-10">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black">
            <LogoMark className="h-5 w-5" />
          </div>
          <span className="text-base font-extrabold tracking-tight text-white">
            Movie Search App
          </span>
        </div>

        <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white">
          <KeyIcon className="h-6 w-6" />
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          Add your TMDB API key
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#a0a0a0] sm:text-base">
          Connect your free The Movie Database (TMDB) key to browse trending movies, search the
          catalogue, and explore cast and trailers.
        </p>

        <ol className="mt-6 space-y-3 rounded-3xl border border-white/10 bg-[#0e0e0e] p-5 text-sm text-[#d4d4d4]">
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white">
              1
            </span>
            <span>
              Create a free account at <span className="font-semibold text-white">themoviedb.org</span> and copy your API Key (v3 auth) under Settings &rarr; API.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white">
              2
            </span>
            <span className="min-w-0">
              Create a <code className="rounded-md bg-white/10 px-1.5 py-0.5 text-xs text-white">.env</code> file in the project root with:
              <span className="mt-2 block overflow-x-auto rounded-2xl border border-white/10 bg-[#161616] px-3.5 py-2.5 font-mono text-xs text-white">
                VITE_TMDB_API_KEY=your_api_key
              </span>
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white">
              3
            </span>
            <span>Restart the dev server to load the environment variable.</span>
          </li>
        </ol>
      </div>
    </div>
  );
}
