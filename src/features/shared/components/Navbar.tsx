"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, MessageSquareWarning, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { HELPDESK_URL_SUBMIT_TICKET } from "../constants";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isAbout = pathname === "/about";

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 4);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const brand = (
    <span className="flex items-center gap-2 font-serif text-2xl font-semibold tracking-tight">
      <Image src="/veris-icon.png" width={52} height={52} alt="" className="-mx-2 size-13" />
      VERIS
    </span>
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors",
        scrolled ? "border-border/60" : "border-transparent",
        scrolled && !isAbout
          ? "bg-background/90 supports-backdrop-filter:bg-background/75 backdrop-blur-xl"
          : "bg-background",
      )}
    >
      <div className="mx-auto flex h-16 w-[92%] max-w-6xl items-center justify-between lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="VERIS official site, home" className="flex w-fit items-center gap-3.5">
          {brand}
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Main"
          className="hidden lg:flex items-center gap-1 xl:gap-2 text-base font-semibold text-primary"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative mx-3 xl:mx-4 py-3 text-[15px] font-semibold transition-colors hover:text-primary",
                  isActive ? "text-primary" : "text-foreground",
                )}
              >
                {link.name}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 6"
                  preserveAspectRatio="none"
                  className={cn(
                    "absolute inset-x-0 bottom-1 h-1.5 w-full origin-left text-secondary motion-safe:transition-transform motion-safe:duration-200",
                    !isActive && "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100",
                  )}
                >
                  <path d="M1 4Q26 -2 63 3Q27 2 2 6Z" fill="currentColor" />
                </svg>
              </Link>
            );
          })}
        </nav>

        {/* Action Button: Guest Bug Report */}
        <div className="hidden lg:flex items-center gap-3 justify-self-end">
          <Link
            href={HELPDESK_URL_SUBMIT_TICKET}
            className="flex items-center gap-2 py-3 text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            <MessageSquareWarning className="size-4" aria-hidden="true" />
            Report a problem
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <div className="lg:hidden flex items-center">
          <Drawer open={isOpen} onOpenChange={setIsOpen}>
            <DrawerTrigger
              className="grid size-11 cursor-pointer place-items-center text-foreground"
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </DrawerTrigger>
            <DrawerContent className="bg-card rounded-t-3xl px-6 pt-4 pb-8 max-h-[90dvh] [&>[data-slot=drawer-content]]:overflow-y-auto">
              <DrawerHeader className="flex flex-row items-center justify-between p-0 pb-3 border-b">
                <DrawerTitle>{brand}</DrawerTitle>
                <DrawerClose
                  aria-label="Close menu"
                  className="grid size-11 place-items-center cursor-pointer"
                >
                  <X size={20} aria-hidden="true" />
                </DrawerClose>
              </DrawerHeader>
              <nav aria-label="Main" className="py-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={link.href === pathname ? "page" : undefined}
                    className="flex items-center gap-3 min-h-12 font-medium text-lg aria-[current=page]:text-primary aria-[current=page]:font-semibold"
                  >
                    {link.name}
                    {link.href === pathname && <span className="size-2 bg-secondary blob-shape-1" />}
                  </Link>
                ))}
              </nav>
              <Link
                href={HELPDESK_URL_SUBMIT_TICKET}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 border-t pt-4 text-sm font-semibold text-primary"
              >
                <MessageSquareWarning size={16} aria-hidden="true" />
                Report a problem
              </Link>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  );
}
