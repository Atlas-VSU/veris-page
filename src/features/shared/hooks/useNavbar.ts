"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const DESKTOP_BREAKPOINT = "(min-width: 1024px)";

export function useNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const closeMenu = () => setIsOpen(false);
    window.addEventListener("popstate", closeMenu);
    return () => window.removeEventListener("popstate", closeMenu);
  }, []);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 4);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP_BREAKPOINT);
    const closeOnDesktop = () => {
      if (query.matches) setIsOpen(false);
    };
    query.addEventListener("change", closeOnDesktop);
    return () => query.removeEventListener("change", closeOnDesktop);
  }, []);

  return { isOpen, setIsOpen, scrolled, pathname };
}
