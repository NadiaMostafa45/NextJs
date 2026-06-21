import Head from "next/head";
import Link from "next/link";

export default function Dashboard() {
  return (
    <>
      <Head>
        <title>Dashboard - NextShop</title>
        <meta name="description" content="View dashboard analytics and metrics." />
      </Head>
      <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black p-8 font-sans">
        <div className="max-w-6xl mx-auto w-full">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white">
                Dashboard Overview
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
                Here is what is happening with your NextShop catalog today.
              </p>
            </div>
            <div>
              <Link
                href="/dashboard/settings"
                className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-xl shadow-md transition-all duration-200"
              >
                ⚙️ Settings
              </Link>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 rounded-2xl shadow-sm">
              <span className="text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-wider">
                Total Products
              </span>
              <h3 className="text-3xl font-black text-zinc-900 dark:text-white mt-1">
                30
              </h3>
              <p className="text-emerald-500 text-xs font-bold mt-2">
                ↑ Synchronized from DummyJSON
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 rounded-2xl shadow-sm">
              <span className="text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-wider">
                Supported Brands
              </span>
              <h3 className="text-3xl font-black text-zinc-900 dark:text-white mt-1">
                Multiple
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-2">
                Fully filterable list
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 rounded-2xl shadow-sm">
              <span className="text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-wider">
                Rendering Performance
              </span>
              <h3 className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
                100%
              </h3>
              <p className="text-indigo-500 text-xs font-bold mt-2">
                Static Site Generated (SSG)
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-100 mb-4">
              Recent Store Activity
            </h2>
            <div className="border-t border-zinc-100 dark:border-zinc-800 divide-y divide-zinc-100 dark:divide-zinc-800 text-sm">
              <div className="py-3 flex justify-between items-center">
                <span className="text-zinc-600 dark:text-zinc-400 font-medium">SSG Build completed successfully</span>
                <span className="text-zinc-400 text-xs">Just now</span>
              </div>
              <div className="py-3 flex justify-between items-center">
                <span className="text-zinc-600 dark:text-zinc-400 font-medium">Product listing catalog fetched</span>
                <span className="text-zinc-400 text-xs">1 min ago</span>
              </div>
              <div className="py-3 flex justify-between items-center">
                <span className="text-zinc-600 dark:text-zinc-400 font-medium">Page layout initialized</span>
                <span className="text-zinc-400 text-xs">5 mins ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
