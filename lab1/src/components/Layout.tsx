import { useRouter } from "next/router";
import Navbar from "./Navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const isErrorPage = ["/404", "/500", "/_error"].includes(router.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-black font-sans antialiased text-zinc-900 dark:text-zinc-50">
      {!isErrorPage && <Navbar />}
      <main className="flex-1 flex flex-col">{children}</main>
    </div>
  );
}
