"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WelcomePreloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Establishing secure gateway...");

  const statusMessages = [
    "Establishing secure gateway...",
    "Syncing NMRA registration databases...",
    "Verifying GDP cold-chain compliance...",
    "Caching high-resolution cleanroom media...",
    "Optimizing island-wide distribution channels...",
    "Finalizing medical pipeline integrations...",
    "Imperial Life Sciences is ready."
  ];

  useEffect(() => {
    // Check if user already saw the preloader in this session
    const hasSeenPreloader = sessionStorage.getItem("hasSeenPreloader");
    if (hasSeenPreloader === "true") {
      setLoading(false);
      return;
    }

    // Set body to overflow hidden while preloading
    document.body.style.overflow = "hidden";

    // Progress counter simulation
    let currentProgress = 0;
    const duration = 2400; // 2.4 seconds total loading time
    const intervalTime = 30;
    const totalSteps = duration / intervalTime;
    const increment = 100 / totalSteps;

    const progressInterval = setInterval(() => {
      currentProgress += increment;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(progressInterval);
        setTimeout(() => {
          setLoading(false);
          sessionStorage.setItem("hasSeenPreloader", "true");
          document.body.style.overflow = "";
        }, 400);
      }
      setProgress(Math.floor(currentProgress));

      // Dynamically update status text based on progress
      const messageIndex = Math.min(
        Math.floor((currentProgress / 100) * statusMessages.length),
        statusMessages.length - 1
      );
      setStatusText(statusMessages[messageIndex]);
    }, intervalTime);

    return () => {
      clearInterval(progressInterval);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-slate-950 text-white font-body"
        >
          {/* Background Aurora Blob */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/25 rounded-full blur-[120px] pointer-events-none animate-pulse" />

          <div className="relative flex flex-col items-center max-w-md px-6 text-center z-10">
            {/* Pulsing circular progress container */}
            <div className="relative w-32 h-32 flex items-center justify-center mb-8">
              {/* Outer glowing track */}
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  className="stroke-white/5"
                  strokeWidth="4"
                  fill="transparent"
                />
                <motion.circle
                  cx="64"
                  cy="64"
                  r="58"
                  className="stroke-primary"
                  strokeWidth="4"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 58}
                  animate={{ strokeDashoffset: 2 * Math.PI * 58 * (1 - progress / 100) }}
                  transition={{ ease: "easeOut", duration: 0.1 }}
                />
              </svg>

              {/* Center percentage */}
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-4xl font-headline font-bold tracking-tight text-white">
                  {progress}%
                </span>
              </div>
            </div>

            {/* Title / Brand */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center gap-1.5 mb-5"
            >
              <h1 className="text-2xl font-headline font-bold tracking-widest text-white">
                IMPERIAL
              </h1>
              <p className="text-[10px] font-label font-bold text-primary uppercase tracking-widest leading-none">
                Life Sciences
              </p>
            </motion.div>

            {/* Status text */}
            <div className="h-6 flex items-center justify-center">
              <motion.p
                key={statusText}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="text-xs font-label uppercase tracking-widest text-slate-400 font-semibold"
              >
                {statusText}
              </motion.p>
            </div>

            {/* Simulated file download indicators */}
            <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden mt-6">
              <motion.div 
                className="h-full bg-primary"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
