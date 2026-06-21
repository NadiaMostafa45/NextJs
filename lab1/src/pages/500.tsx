import Head from "next/head";
import Link from "next/link";

export default function Custom500() {
  return (
    <>
      <Head>
        <title>Server Error - NextShop</title>
        <meta name="description" content="An unexpected server-side error occurred." />
      </Head>

      <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 text-white px-6 py-12 font-sans">
        <div className="max-w-md w-full text-center flex flex-col items-center">
          {/* Error Icon */}
          <div className="w-20 h-20 bg-rose-500/10 text-rose-500 border border-rose-500/25 rounded-2xl flex items-center justify-center text-4xl mb-6 shadow-lg shadow-rose-500/5 animate-bounce">
            ⚠
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight mb-3 bg-clip-text text-transparent bg-gradient-to-r from-zinc-50 to-zinc-400">
            Internal Server Error
          </h1>

          <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
            An unexpected error occurred while rendering this page. The navigation bar has been hidden as requested.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
            <Link
              href="/"
              className="flex-1 py-3 px-5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg hover:shadow-indigo-600/20 transition-all flex items-center justify-center cursor-pointer"
            >
              Go to Home
            </Link>
            <button
              onClick={() => typeof window !== "undefined" && window.location.reload()}
              className="flex-1 py-3 px-5 text-sm font-bold text-zinc-300 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 rounded-xl transition-all flex items-center justify-center cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
