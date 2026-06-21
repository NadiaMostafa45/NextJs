import Head from "next/head";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us - NextShop</title>
        <meta name="description" content="Learn more about NextShop architecture and routing structure." />
      </Head>
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black py-16 px-6 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-purple-500/10 rounded-full filter blur-3xl dark:bg-purple-500/5 pointer-events-none"></div>

        <div className="max-w-2xl text-center relative z-10">
          <div className="w-16 h-16 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-8 shadow-lg shadow-indigo-500/20">
            ✨
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-6">
            About NextShop
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 text-base leading-relaxed mb-6">
            NextShop is a web application constructed to demonstrate the robust capabilities of the 
            Next.js Pages Router framework. It covers key routing techniques, custom configurations, 
            conditional global elements, and high-performance Static Site Generation (SSG).
          </p>
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 rounded-2xl p-6 text-left shadow-sm">
            <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-100 mb-4">
              Core Technical Features
            </h2>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex items-center gap-2">
                <span className="text-emerald-500">✔</span> Next.js Pages Routing (index, nesting, dynamic parameters)
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-500">✔</span> Custom Layout with router path tracking to hide the navbar in error pages
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-500">✔</span> Static Site Generation (SSG) with dynamic path parameters via dummyjson API
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-500">✔</span> Client-side sorting and brand-specific item filtering
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
