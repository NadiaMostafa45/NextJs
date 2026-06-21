"use client";

import { NavbarProvider, useNavbar } from "../context/NavbarContext";
import Navbar from "./Navbar";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <NavbarProvider>
      <ClientLayoutInner>{children}</ClientLayoutInner>
    </NavbarProvider>
  );
}

function ClientLayoutInner({ children }: { children: React.ReactNode }) {
  const { showNavbar } = useNavbar();

  return (
    <>
      {showNavbar && <Navbar />}
      <main className="flex-1 flex flex-col">{children}</main>
    </>
  );
}
