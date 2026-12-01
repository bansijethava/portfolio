"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Award, Sparkles } from "lucide-react";

type TransitionPhase = "idle" | "entering" | "exiting";

interface PageTransitionContextValue {
  navigateWithTransition: (href: string, label?: string) => void;
  phase: TransitionPhase;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  navigateWithTransition: () => {},
  phase: "idle",
});

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [transitionLabel, setTransitionLabel] = useState(
    "Google Student Ambassador Journey"
  );
  const previousPathnameRef = useRef(pathname);
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }, []);

  // When route finishes changing, smoothly reveal the new page
  useEffect(() => {
    if (previousPathnameRef.current !== pathname) {
      previousPathnameRef.current = pathname;
      if (phase === "entering") {
        const revealTimer = setTimeout(() => {
          setPhase("exiting");
          const doneTimer = setTimeout(() => {
            setPhase("idle");
          }, 420);
          timersRef.current.push(doneTimer);
        }, 120);
        timersRef.current.push(revealTimer);
      }
    }
  }, [pathname, phase]);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  const navigateWithTransition = useCallback(
    (href: string, label?: string) => {
      // Respect reduced-motion preference
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const targetPath = href.split("#")[0] || "/";
      if (prefersReducedMotion || targetPath === pathname) {
        router.push(href);
        return;
      }

      clearAllTimers();
      setTransitionLabel(label || "Loading Experience");
      setPhase("entering");

      // Navigate once overlay smoothly covers the screen
      const pushTimer = setTimeout(() => {
        router.push(href);
      }, 340);

      // Safety fallback in case route transition completes instantly or is aborted
      const safetyTimer = setTimeout(() => {
        setPhase((current) => (current === "entering" ? "exiting" : current));
        const resetTimer = setTimeout(() => {
          setPhase("idle");
        }, 420);
        timersRef.current.push(resetTimer);
      }, 1500);

      timersRef.current.push(pushTimer, safetyTimer);
    },
    [pathname, router, clearAllTimers]
  );

  const isOverlayActive = phase !== "idle";

  return (
    <PageTransitionContext.Provider value={{ navigateWithTransition, phase }}>
      {children}

      {/* Smooth Inter-Page Transition Overlay */}
      {isOverlayActive && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-[10000] flex items-center justify-center bg-white/95 dark:bg-[#080B12]/95 backdrop-blur-xl transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            phase === "entering"
              ? "opacity-100 scale-100 pointer-events-auto"
              : "opacity-0 scale-[1.03] pointer-events-none"
          }`}
        >
          {/* Ambient Soft Coral Glow */}
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#FFE6E4]/70 dark:bg-[#FF6B6B]/15 blur-3xl pointer-events-none" />

          <div
            className={`relative flex flex-col items-center text-center px-6 transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              phase === "entering"
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0"
            }`}
          >
            {/* Pulsing Emblem */}
            <div className="relative mb-5">
              <div className="absolute inset-0 rounded-full bg-[#FF5757]/25 animate-ping" />
              <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF5757] to-[#E83E3E] text-white flex items-center justify-center shadow-pill">
                <Award className="w-8 h-8" />
              </div>
            </div>

            {/* Destination Badge */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFE6E4] dark:bg-[#FF6B6B]/15 border border-[#FFD6D3] dark:border-[#FF6B6B]/30 text-[#FF5757] dark:text-[#FF8080] text-xs font-bold uppercase tracking-wider mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bansi Jethava</span>
            </div>

            <p className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white tracking-tight">
              {transitionLabel}
            </p>

            {/* Smooth Shimmer Bar */}
            <div className="mt-4 w-44 h-1 rounded-full bg-[#F3F4F6] dark:bg-white/[0.10] overflow-hidden">
              <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#FF8A7A] via-[#FF5757] to-[#FF8A7A] animate-progress-shimmer" />
            </div>
          </div>
        </div>
      )}
    </PageTransitionContext.Provider>
  );
}

interface TransitionLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  transitionLabel?: string;
  ariaLabel?: string;
  onClick?: () => void;
}

export function TransitionLink({
  href,
  children,
  className = "",
  transitionLabel,
  ariaLabel,
  onClick,
}: TransitionLinkProps) {
  const { navigateWithTransition } = usePageTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Allow standard browser behavior for modified clicks (Ctrl+Click, Cmd+Click, Shift+Click)
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    e.preventDefault();
    onClick?.();
    navigateWithTransition(href, transitionLabel);
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
