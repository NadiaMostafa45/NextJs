import Head from "next/head";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <>
      <Head>
        <title>NextShop - Modern eCommerce Template</title>
        <meta
          name="description"
          content="Explore NextShop, a state-of-the-art web application powered by Next.js and Tailwind CSS."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div
        className={`${geistSans.variable} ${geistMono.variable} flex flex-col flex-1 items-center justify-center font-sans bg-zinc-50 dark:bg-black overflow-hidden relative`}
      >
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full filter blur-3xl dark:bg-indigo-500/5 animate-pulse pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full filter blur-3xl dark:bg-pink-500/5 animate-pulse pointer-events-none" style={{ animationDelay: '2s' }}></div>

        <main className="flex flex-col items-center justify-center max-w-4xl px-6 py-20 text-center z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold mb-6 border border-indigo-500/20">
            <span>🚀</span> Powered by Next.js Pages Router
          </div>

          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-zinc-900 dark:text-white leading-none mb-6">
            Welcome to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
              NextShop
            </span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mb-12 font-medium">
            Discover a premium, lightning-fast shopping experience constructed using Next.js Static Site Generation (SSG). 
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl">
            {/* Products Card */}
            <Link
              href="/products"
              className="group flex flex-col items-start p-6 bg-white dark:bg-zinc-900/60 backdrop-blur-md rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 shadow-sm hover:shadow-xl hover:border-indigo-500/30 dark:hover:border-indigo-500/30 transition-all duration-300 text-left"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                🛍️
              </div>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                Products
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-2 leading-relaxed">
                Browse our high-quality catalog fetched dynamically using SSG. Brand filtration and pricing sort included.
              </p>
            </Link>

            {/* Dashboard Card */}
            <Link
              href="/dashboard"
              className="group flex flex-col items-start p-6 bg-white dark:bg-zinc-900/60 backdrop-blur-md rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 shadow-sm hover:shadow-xl hover:border-purple-500/30 dark:hover:border-purple-500/30 transition-all duration-300 text-left"
            >
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                📊
              </div>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                Dashboard
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-2 leading-relaxed">
                Review personal metrics, store stats, and navigate through nested settings pages using our clean routing.
              </p>
            </Link>

            {/* About Card */}
            <Link
              href="/about"
              className="group flex flex-col items-start p-6 bg-white dark:bg-zinc-900/60 backdrop-blur-md rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 shadow-sm hover:shadow-xl hover:border-pink-500/30 dark:hover:border-pink-500/30 transition-all duration-300 text-left"
            >
              <div className="w-12 h-12 rounded-xl bg-pink-500/10 text-pink-600 dark:text-pink-400 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                ✨
              </div>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                About Us
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-2 leading-relaxed">
                Learn more about our development goals, layout structuring, and error-page conditional navigation components.
              </p>
            </Link>
          </div>
        </main>
      </div>
    </>
  );
}
