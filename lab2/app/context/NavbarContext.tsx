"use client";
import React, { createContext, useContext, useState } from "react";

type NavbarContextType = {
  showNavbar: boolean;
  setShowNavbar: (show: boolean) => void;
};

const NavbarContext = createContext<NavbarContextType>({
  showNavbar: true,
  setShowNavbar: () => {},
});

export function NavbarProvider({ children }: { children: React.ReactNode }) {
  const [showNavbar, setShowNavbar] = useState(true);

  return (
    <NavbarContext.Provider value={{ showNavbar, setShowNavbar }}>
      {children}
    </NavbarContext.Provider>
  );
}

export function useNavbar() {
  return useContext(NavbarContext);
}
