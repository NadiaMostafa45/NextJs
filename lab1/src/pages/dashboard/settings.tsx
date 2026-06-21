import Head from "next/head";
import Link from "next/link";

export default function Settings() {
  return (
    <>
      <Head>
        <title>Settings - NextShop</title>
        <meta name="description" content="Manage dashboard settings." />
      </Head>
      <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black p-8 font-sans">
        <div className="max-w-4xl mx-auto w-full">
          <div className="flex items-center gap-2 mb-6">
            <Link
              href="/dashboard"
              className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              ← Back to Dashboard
            </Link>
          </div>

          <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white mb-8">
            System Settings
          </h1>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 rounded-2xl p-6 shadow-sm mb-6">
            <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-100 mb-4">
              eCommerce Settings
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Default Currency
                </label>
                <select className="bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full max-w-xs">
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Store Mode
                </label>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
                    Catalog Mode Only
                  </span>
                  <span className="text-xs text-zinc-500">Checkout is disabled</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-100 mb-4">
              Layout Preferences
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm py-2">
                <div>
                  <h3 className="font-semibold text-zinc-700 dark:text-zinc-300">Show Navigation Bar</h3>
                  <p className="text-zinc-500 text-xs">If enabled, the navigation bar will show on standard pages</p>
                </div>
                <div className="px-3 py-1 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                  Always Active
                </div>
              </div>
              <div className="flex items-center justify-between text-sm py-2 border-t border-zinc-100 dark:border-zinc-800">
                <div>
                  <h3 className="font-semibold text-zinc-700 dark:text-zinc-300">Hide Navbar on Error</h3>
                  <p className="text-zinc-500 text-xs">If rendering a 404 or 500, the navbar is hidden</p>
                </div>
                <div className="px-3 py-1 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                  Active in Layout
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
