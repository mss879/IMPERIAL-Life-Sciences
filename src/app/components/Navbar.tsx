"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Blogs", path: "/blogs" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* Desktop Floating Glassmorphic Navbar */}
      <nav
        className={`fixed left-1/2 -translate-x-1/2 w-[90%] max-w-7xl rounded-full z-50 flex justify-between items-center px-6 xl:px-10 py-3 lg:py-4.5 hidden lg:flex transition-all duration-500 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.08),0_4px_16px_rgba(0,0,0,0.03),inset_0_1px_0_rgba(255,255,255,0.9)] ${
          scrolled
            ? "top-4 bg-white/80 backdrop-blur-xl border border-white/60"
            : "top-8 bg-white/95 backdrop-blur-xl border border-white/80"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/logo.webp"
            alt="Imperial Life Sciences Logo"
            width={146}
            height={50}
            className="h-10 w-auto object-contain shrink-0"
            priority
          />
        </Link>

        {/* Navigation Links */}
        <ul className="flex gap-4 xl:gap-8 items-center font-label">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <li key={item.path} className="relative py-1">
                <Link
                  href={item.path}
                  className={`text-sm font-bold tracking-wider uppercase transition-colors duration-250 hover:text-primary ${
                    isActive ? "text-primary" : "text-foreground/80"
                  }`}
                >
                  {item.name}
                </Link>
                {isActive && (
                  <motion.div
                    layoutId="activeNavUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Action Button */}
        <Link
          href="/contact"
          className="bg-primary hover:bg-primary-dim text-white font-label font-bold text-[10px] tracking-widest uppercase px-5 xl:px-7 py-2.5 lg:py-3 rounded-full hover:scale-103 hover:shadow-md transition-all duration-350"
        >
          Inquire
        </Link>
      </nav>

      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-outline-variant z-50 lg:hidden px-6 h-16 flex justify-between items-center">
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/logo.webp"
            alt="Imperial Life Sciences Logo"
            width={117}
            height={40}
            className="h-8 w-auto object-contain shrink-0"
            priority
          />
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="p-1 text-primary rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed top-16 left-0 w-full z-40 lg:hidden border-b border-outline-variant bg-white/95 backdrop-blur-md overflow-hidden"
          >
            <div className="px-6 py-6 space-y-3 font-label">
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-2.5 rounded-xl text-base font-bold transition-all ${
                      isActive
                        ? "bg-primary/5 text-primary"
                        : "text-foreground/80 hover:bg-slate-50 hover:text-primary"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <div className="pt-4 px-4">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-center px-6 py-3 rounded-full text-xs font-bold text-white bg-primary transition-colors shadow-sm"
                >
                  Inquire
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
