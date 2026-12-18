"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MessageSquareWarning, Menu, Home, X, CreditCard, Info, HelpCircle, Mail } from "lucide-react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Layer } from "@hugeicons/core-free-icons";
import { NavLink } from "../types";

function IconRenderer({ icon, className }: { icon: any; className?: string }) {
  if (!icon) return null;

  if (Array.isArray(icon)) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        {icon.map(([elementTag, attributes], idx) => {
          const Tag = elementTag as any;
          const { key: nodeKey, ...restAttributes } = attributes;
          return <Tag key={nodeKey || idx} {...restAttributes} />;
        })}
      </svg>
    );
  }

  const Component = icon;
  return <Component className={className} />;
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const home = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!home) return;
    const update = () => setScrolled(window.scrollY > 4);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [home]);

  const navLinks: NavLink[] = [
    { name: "Home", href: "/", icon: Home },
    { name: "Services", href: "/services", icon: Layer },
    { name: "Pricing", href: "/pricing", icon: CreditCard },
    { name: "About", href: "/about", icon: Info },
    { name: "FAQ", href: "/faq", icon: HelpCircle },
    { name: "Contact", href: "/contact", icon: Mail },
  ];

  const brand = (
    <span className="flex items-center gap-2 font-serif text-2xl font-semibold tracking-tight">
      <Image src="/veris-icon.png" width={52} height={52} alt="" className="-mx-2 size-13" />
      VERIS
    </span>
  );

  return (
    <header
      className={
        home
          ? cn(
              "sticky top-0 z-50 transition-colors border-b",
              scrolled
                ? "bg-background/90 supports-backdrop-filter:bg-background/75 backdrop-blur-xl border-border/60"
                : "bg-background border-transparent",
            )
          : "sticky top-0 z-50 w-full px-6 sm:px-8 lg:px-12 pt-5 md:pt-8 flex flex-col items-center animate-fade-in-up"
      }
    >
      <div
        className={
          home
            ? "mx-auto flex h-16 w-[92%] max-w-6xl items-center justify-between lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr]"
            : "w-full max-w-[80rem] h-16 md:h-[4.5rem] px-5 md:px-7 bg-card/90 backdrop-blur-md border border-border rounded-full shadow-soft flex items-center justify-between transition-all duration-300"
        }
      >
        <Link
          href="/"
          aria-label={home ? "VERIS official site, home" : undefined}
          className="flex w-fit items-center gap-3.5"
        >
          {home ? (
            brand
          ) : (
            <>
              <Avatar size="lg">
                <AvatarImage src="/veris-icon.png" alt="VERIS logo" />
                <AvatarFallback className="bg-primary text-primary-foreground font-serif font-extrabold text-base">
                  V
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col ">
                <span className="font-bold text-foreground tracking-tight text-lg font-serif leading-none">
                  VERIS
                </span>
                <span className="mt-1 inline-flex w-fit items-center rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-primary">
                  Official Site
                </span>
              </div>
            </>
          )}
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
                className={
                  home
                    ? cn(
                        "group relative mx-3 xl:mx-4 py-3 text-[15px] font-semibold transition-colors hover:text-primary",
                        isActive ? "text-primary" : "text-foreground",
                      )
                    : cn(
                        "relative px-4 py-2 rounded-full font-sans text-sm transition-all duration-200",
                        isActive
                          ? "bg-primary/10 text-primary font-semibold"
                          : "text-muted-foreground hover:text-primary hover:bg-muted",
                      )
                }
              >
                {link.name}
                {home && (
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
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Button: Guest Bug Report */}
        <div className="hidden lg:flex items-center gap-3 justify-self-end">
          <Link
            href="/bug-report"
            className={
              home
                ? "flex items-center gap-2 py-3 text-sm font-semibold text-primary hover:underline underline-offset-4"
                : "group flex items-center gap-2 px-6 py-3 text-xs font-semibold rounded-full bg-secondary text-secondary-foreground shadow-soft hover:shadow-float hover:bg-secondary/90 hover:scale-[1.06] active:scale-95 transition-all duration-300"
            }
          >
            <MessageSquareWarning className={home ? "size-4" : "size-5"} />
            {home ? "Report a problem" : "Report a Problem"}
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <div className="lg:hidden flex items-center">
          <Drawer open={isOpen} onOpenChange={setIsOpen}>
            <DrawerTrigger
              className={
                home
                  ? "grid size-11 cursor-pointer place-items-center text-foreground"
                  : "p-2.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center cursor-pointer"
              }
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </DrawerTrigger>
            <DrawerContent
              className={
                home
                  ? "bg-card rounded-t-3xl px-6 pt-4 pb-8 max-h-[90dvh] [&>[data-slot=drawer-content]]:overflow-y-auto"
                  : "bg-card border-t border-border px-6 pb-8 pt-2 rounded-t-[2.5rem] shadow-float max-h-[85vh]"
              }
            >
              {home ? (
                <>
                  <DrawerHeader className="flex flex-row items-center justify-between p-0 pb-3 border-b">
                    <DrawerTitle>{brand}</DrawerTitle>
                    <DrawerClose
                      aria-label="Close menu"
                      className="grid size-11 place-items-center cursor-pointer"
                    >
                      <X size={20} />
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
                    href="/bug-report"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2 border-t pt-4 text-sm font-semibold text-primary"
                  >
                    <MessageSquareWarning size={16} />
                    Report a problem
                  </Link>
                </>
              ) : (
                <>
                  <div className="mx-auto w-12 h-1.5 rounded-full bg-muted-foreground/20 mb-5" />
                  <div className="space-y-6">
                    <DrawerHeader className="text-left border-b border-border pb-5 p-0">
                      <DrawerTitle className="flex items-start justify-start gap-3.5 w-full">
                        <Avatar className="w-10 h-10 shrink-0">
                          <AvatarImage src="/veris-icon.png" alt="VERIS logo" />
                          <AvatarFallback className="bg-primary text-primary-foreground font-serif font-bold text-sm">
                            V
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col gap-1.5 items-start">
                          <span className="font-bold text-foreground text-base font-serif leading-none">
                            VERIS
                          </span>
                          <span className="text-[10px] font-bold text-primary tracking-wider uppercase bg-muted px-2 py-0.5 rounded-full w-fit leading-none">
                            Official Site
                          </span>
                        </div>
                      </DrawerTitle>
                    </DrawerHeader>

                    {/* Vertical menu layout track with Icons + Active state tags */}
                    <nav className="flex flex-col gap-1">
                      {navLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                              "flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all relative overflow-hidden group active:scale-98",
                              isActive
                                ? "text-primary bg-primary/5 font-semibold"
                                : "text-foreground hover:bg-muted",
                            )}
                          >
                            {isActive && (
                              <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-primary rounded-r-full" />
                            )}

                            <IconRenderer
                              icon={link.icon}
                              className={cn(
                                "w-4 h-4 transition-colors",
                                isActive
                                  ? "text-primary"
                                  : "text-muted-foreground group-hover:text-foreground",
                              )}
                            />
                            {link.name}
                          </Link>
                        );
                      })}
                    </nav>
                  </div>

                  {/* Secure full-width CTA placed directly at baseline drawer foot */}
                  <div className="pt-4 border-t border-border mt-6">
                    <Link
                      href="/bug-report"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-center gap-2 w-full py-3.5 text-xs font-semibold rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-soft transition-all active:scale-95"
                    >
                      <MessageSquareWarning className="w-4 h-4" />
                      Report a Problem
                    </Link>
                  </div>
                </>
              )}
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  );
}
