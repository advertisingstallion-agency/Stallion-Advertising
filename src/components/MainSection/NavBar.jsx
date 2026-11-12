"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetClose,
  SheetCloseButton,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import UniCorne from "@/assets/unicorn.png";
import { Link, useLocation } from "react-router-dom";

const navigationLinks = [
  { href: "/", label: "Home" },
  // { href: "/consulting", label: "Consulting" },
  { href: "/lead-generation", label: "Lead Generation" },
  { href: "/development", label: "Development" },
  // { href: "/case-studies", label: "Case Studies" },
];

export default function Component() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 flex h-18 w-full items-center px-5 text-white transition-colors duration-300 sm:px-8 lg:px-16 ${scrolled ? "bg-[#0a0c0d]/90 shadow-lg backdrop-blur-md" : "bg-transparent"}`}
    >
      <div className="grid w-full grid-cols-1 items-center lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <div className="flex min-w-0 items-center gap-2">
          {/* Mobile menu trigger */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                className="size-10 rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-[#bafc0c] lg:hidden"
                size="icon"
                variant="ghost"
                aria-label="Open navigation menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="px-5 sm:px-6 lg:hidden">
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <img src={UniCorne} alt="" width="28" height="28" className="size-7 shrink-0 object-contain" />
                  <div className="min-w-0">
                    <SheetTitle className="text-xs leading-relaxed tracking-[.06em] sm:text-sm">
                      STALLION <span className="block text-[#bafc0c]">ADVERTISING</span>
                    </SheetTitle>
                    <SheetDescription className="mt-1 text-[11px] leading-relaxed sm:text-xs">
                      360° Marketing Agency
                    </SheetDescription>
                  </div>
                </div>
                <SheetCloseButton className="flex size-11 shrink-0 items-center justify-center" />
              </div>

              <div className="mt-12">
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-[#bafc0c]/70">
                  Explore
                </p>
                <nav aria-label="Mobile navigation" className="flex flex-col">
                  {navigationLinks.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link
                        to={link.href}
                        className="group flex items-center justify-between border-t border-white/10 py-5 text-xl font-semibold transition-colors hover:text-[#bafc0c] focus-visible:outline-none focus-visible:text-[#bafc0c]"
                      >
                        <span>{link.label}</span>
                        <span
                          className="text-sm text-white/30 transition group-hover:translate-x-1 group-hover:text-[#bafc0c]"
                          aria-hidden="true"
                        >
                          ↗
                        </span>
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
              </div>

              <div className="mt-auto border-t border-white/10 pt-6">
                <p className="mb-4 text-sm text-white/55">
                  Ready to grow your business?
                </p>
                <SheetClose asChild>
                  <Link
                    to="/contact-us"
                    className="flex min-h-12 w-full items-center justify-between gap-3 rounded-lg bg-[#bafc0c] px-5 py-3 font-bold text-[#0a0c0d] transition-colors hover:bg-[#d2ff59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Contact Us
                    <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </Link>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <a className="min-w-0 text-primary hover:text-primary/90" href="/">
            <div className="flex items-center gap-2">
              <img src={UniCorne} alt="logo" width="28" height="28" />
              <span className="text-xs font-extrabold tracking-[.08em] text-white sm:text-sm">
                STALLION <span className="text-[#a3d938]">ADVERTISING</span>
              </span>
            </div>
          </a>
        </div>

        {/* Desktop Navigation menu */}
        <NavigationMenu className="hidden lg:flex lg:flex-none">
          <NavigationMenuList className="gap-5">
            {navigationLinks.map((link) => (
              <NavigationMenuItem key={link.href}>
                <NavigationMenuLink
                  active={pathname === link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={`rounded-none border-b-2 px-2 py-2 text-sm font-semibold transition-colors hover:border-[#bafc0c] hover:bg-transparent hover:text-[#bafc0c] focus:bg-transparent focus:text-[#bafc0c] data-[active]:bg-transparent data-[active]:text-[#bafc0c] ${
                    pathname === link.href
                      ? "border-[#bafc0c] text-[#bafc0c]"
                      : "border-transparent text-white"
                  }`}
                  href={link.href}
                >
                  {link.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <Link
          to="/contact-us"
          className="hidden min-h-10 items-center justify-self-end gap-3 rounded-lg bg-[#bafc0c] px-4 py-2 text-sm font-bold text-[#0a0c0d] transition-colors hover:bg-[#d2ff59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:inline-flex"
        >
          Contact Us
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
