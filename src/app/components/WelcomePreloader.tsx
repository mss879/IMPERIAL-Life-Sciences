"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

// Hero slideshow frames. The first is downloaded DURING the preloader so the
// hero (the LCP image) is already cached the moment the intro lifts away. The
// path must match the `unoptimized` <Image> source in HomeClient so the browser
// dedupes them into a single request.
const HERO_IMAGES = [
  "/images/hero_cleanroom.webp",
  "/images/hero_warehouse.webp",
  "/images/hero_distribution.webp",
];

const WELCOME_TEXT = "Welcome to Imperial";
const MIN_DURATION = 2000; // intro lasts about 2 seconds
const MAX_DURATION = 5000; // safety valve so a slow network never traps the user
// Pace the typewriter so the phrase types across (most of) the 3-second intro.
const TYPE_INTERVAL = Math.round(MIN_DURATION / (WELCOME_TEXT.length + 1));

export default function WelcomePreloader() {
  const [loading, setLoading] = useState(true);
  const [typed, setTyped] = useState("");
  const prefersReducedMotion = useReducedMotion();

  // Typewriter effect for the "Welcome to Imperial" headline.
  useEffect(() => {
    let i = 0;
    const typer = setInterval(() => {
      i += 1;
      setTyped(WELCOME_TEXT.slice(0, i));
      if (i >= WELCOME_TEXT.length) clearInterval(typer);
    }, TYPE_INTERVAL);
    return () => clearInterval(typer);
  }, []);

  // Hold the intro for at least MIN_DURATION while the hero image downloads,
  // then lift it. The intro plays on every full page load / refresh (it does
  // not replay on client-side navigation, because this stays mounted in the
  // root layout and its effect only runs once per full document load).
  useEffect(() => {
    document.body.style.overflow = "hidden";

    let heroReady = false;
    let minElapsed = false;
    let closed = false;

    const finish = () => {
      if (closed) return;
      closed = true;
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
      document.body.style.overflow = "";
      setLoading(false);
    };
    // Dismiss once BOTH the minimum intro time has elapsed and the hero image
    // is cached — gated on independent timers so nothing can trap the user.
    const tryFinish = () => {
      if (minElapsed && heroReady) finish();
    };

    const hero = new window.Image();
    const markReady = () => {
      heroReady = true;
      tryFinish();
    };
    hero.onload = markReady;
    hero.onerror = markReady; // never block on a failed fetch
    hero.src = HERO_IMAGES[0];
    if (hero.complete) heroReady = true; // already cached

    const minTimer = setTimeout(() => {
      minElapsed = true;
      tryFinish();
    }, MIN_DURATION);
    const maxTimer = setTimeout(finish, MAX_DURATION); // hard safety valve

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.4 } }
              : {
                  opacity: 0,
                  y: "-100%",
                  transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
                }
          }
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950 px-6 text-white font-body"
          role="status"
          aria-label="Welcome to Imperial"
        >
          <p
            className="text-center font-headline font-bold tracking-tight text-white leading-tight text-4xl sm:text-5xl md:text-6xl"
            aria-hidden="true"
          >
            {typed}
            <span className="text-primary preloader-caret">|</span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
