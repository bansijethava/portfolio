"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { googleStudentAmbassadorData } from "@/lib/portfolio-data";
import { siteConfig } from "@/lib/site-config";
import { TransitionLink } from "./PageTransitionProvider";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Heart,
  MapPin,
  Sparkles,
} from "lucide-react";

function ScrollRevealCard({
  children,
  delayMs = 0,
  className = "",
}: {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-6 scale-[0.98]"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function AmbassadorJourneyContent() {
  return (
    <main
      id="main-content"
      className="flex flex-col min-h-screen bg-white dark:bg-[#080B12] transition-colors duration-200 pt-28 sm:pt-36 pb-20"
    >
      {/* Journey Hero Section: Badge & Heading Above Photo + Separate Editorial Split */}
      <section
        aria-labelledby="journey-page-heading"
        className="section-container mb-14 sm:mb-24 animate-soft-scale"
        style={{ animationDelay: "120ms" }}
      >
        {/* Upper Header (Always visible above photo on mobile & desktop) */}
        <div
          className="max-w-3xl mb-8 sm:mb-12 animate-fade-up"
          style={{ animationDelay: "160ms" }}
        >
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFE6E4] dark:bg-[#FF6B6B]/12 dark:border dark:border-[#FF6B6B]/30 text-[#FF5757] dark:text-[#FF8080] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-5 sm:mb-6">
            <Award className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
            <span>{googleStudentAmbassadorData.badge}</span>
          </div>

          <h1
            id="journey-page-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] dark:text-white tracking-tight leading-[1.15]"
          >
            Google Student Ambassador{" "}
            <span className="text-[#FF5757] dark:text-[#FF7D77]">
              Journey
            </span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Separate Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[270px] sm:max-w-[340px]">
              <div
                className="absolute -inset-3 sm:-inset-4 rounded-[2.5rem] bg-gradient-to-tr from-[#FFE6E4]/80 via-[#FFD1CD]/35 to-transparent dark:from-[#FF6B6B]/20 dark:via-transparent blur-2xl pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative -rotate-1 sm:-rotate-2 rounded-[1.75rem] sm:rounded-[2rem] bg-[#FFE6E4] dark:bg-[#141B2D] border border-[#FFD1CD] dark:border-[#FF6B6B]/30 p-1.5 sm:p-2 shadow-card transition-transform duration-500 hover:rotate-0">
                <div className="relative rotate-1 sm:rotate-2 aspect-[4/5] w-full rounded-[1.45rem] sm:rounded-[1.65rem] overflow-hidden bg-white dark:bg-[#0F1520] border-2 border-white dark:border-white/[0.12] shadow-xl group transition-transform duration-500 hover:rotate-0">
                  <Image
                    src={siteConfig.portraitPath}
                    alt="Bansi Jethava — Google Student Ambassador"
                    fill
                    priority
                    sizes="(max-width: 640px) 270px, 340px"
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Separate Journey Overview Content */}
          <div className="lg:col-span-7 space-y-5 min-w-0">
            <p
              className="text-sm sm:text-base text-[#4B5563] dark:text-slate-200 leading-relaxed animate-fade-up"
              style={{ animationDelay: "260ms" }}
            >
              {googleStudentAmbassadorData.summary}
            </p>

            {/* Metadata Grid */}
            <div
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 animate-fade-up"
              style={{ animationDelay: "320ms" }}
            >
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FAFAFA] dark:bg-[#0F1520] border border-[#E5E7EB]/80 dark:border-white/[0.10] hover:border-[#FFD1CD] dark:hover:border-[#FF6B6B]/35 transition-all duration-300 hover:-translate-y-0.5 min-w-0">
                <Calendar className="w-4 h-4 text-[#FF5757] flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF] dark:text-slate-400">
                    Cohort Term
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#111827] dark:text-white break-words">
                    {googleStudentAmbassadorData.semesterLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FAFAFA] dark:bg-[#0F1520] border border-[#E5E7EB]/80 dark:border-white/[0.10] hover:border-[#FFD1CD] dark:hover:border-[#FF6B6B]/35 transition-all duration-300 hover:-translate-y-0.5 min-w-0">
                <GraduationCap className="w-4 h-4 text-[#FF5757] flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF] dark:text-slate-400">
                    Campus
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#111827] dark:text-white break-words">
                    AVPTI GTU College
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FAFAFA] dark:bg-[#0F1520] border border-[#E5E7EB]/80 dark:border-white/[0.10] hover:border-[#FFD1CD] dark:hover:border-[#FF6B6B]/35 transition-all duration-300 hover:-translate-y-0.5 min-w-0">
                <MapPin className="w-4 h-4 text-[#FF5757] flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF] dark:text-slate-400">
                    Location
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#111827] dark:text-white break-words">
                    Rajkot, Gujarat
                  </p>
                </div>
              </div>
            </div>

            {/* Vision Quote */}
            <div
              className="pt-2 flex items-start gap-2.5 text-xs sm:text-sm font-medium italic text-[#111827] dark:text-slate-100 animate-fade-up"
              style={{ animationDelay: "380ms" }}
            >
              <Heart className="w-4 h-4 text-[#FF5757] dark:text-[#FF8080] fill-[#FF5757] dark:fill-[#FF7D77] flex-shrink-0 mt-0.5 animate-pulse" />
              <span>&ldquo;{googleStudentAmbassadorData.visionQuote}&rdquo;</span>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Milestones Section */}
      <section
        aria-labelledby="milestones-heading"
        className="section-container mb-14 sm:mb-20"
      >
        <ScrollRevealCard delayMs={40} className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFE6E4] dark:bg-[#FF6B6B]/12 dark:border dark:border-[#FF6B6B]/30 text-[#FF5757] dark:text-[#FF8080] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Journey Roadmap &amp; Impact</span>
          </div>
          <h2
            id="milestones-heading"
            className="text-2xl sm:text-3xl font-bold text-[#111827] dark:text-white tracking-tight"
          >
            Milestones as a Google Student Ambassador
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#6B7280] dark:text-slate-400 leading-relaxed">
            Key pillars and responsibilities guiding my 2026 Semester 2 term.
          </p>
        </ScrollRevealCard>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {googleStudentAmbassadorData.highlights.map((milestone, index) => (
            <ScrollRevealCard key={milestone.step} delayMs={index * 110}>
              <div className="h-full p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#0F1520] border border-[#F3F4F6] dark:border-white/[0.10] shadow-card hover:border-[#FFD1CD] dark:hover:border-[#FF6B6B]/45 hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#FFE6E4] dark:bg-[#FF6B6B]/12 text-[#FF5757] dark:text-[#FF8080] text-xs font-bold group-hover:bg-[#FF5757] group-hover:text-white transition-colors duration-300">
                      Step {milestone.step}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-[#FF5757] dark:text-[#FF8080] transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white tracking-tight">
                    {milestone.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] dark:text-slate-200 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            </ScrollRevealCard>
          ))}
        </div>
      </section>

      {/* Bottom CTA Card */}
      <section className="section-container mb-12 sm:mb-14">
        <ScrollRevealCard delayMs={100}>
          <div className="p-6 sm:p-9 rounded-3xl bg-[#FAFAFA] dark:bg-[#0F1520] border border-[#E5E7EB] dark:border-white/[0.10] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:border-[#FFD1CD] dark:hover:border-[#FF6B6B]/35 transition-colors duration-300">
            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
                Want to collaborate or connect for campus tech initiatives?
              </h2>
              <p className="text-xs sm:text-sm text-[#6B7280] dark:text-slate-400">
                Explore my verified certifications or reach out directly via the contact section.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <TransitionLink
                href="/#certificates"
                transitionLabel="Certifications & Events"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[#141B2D] border border-[#E5E7EB] dark:border-white/[0.12] text-xs sm:text-sm font-semibold text-[#111827] dark:text-white hover:border-[#FF5757]/50 hover:text-[#FF5757] transition-all"
              >
                <span>View Certifications &amp; Events</span>
              </TransitionLink>
              <TransitionLink
                href="/#contact"
                transitionLabel="Connect with Bansi"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5757] hover:bg-[#E83E3E] text-white text-xs sm:text-sm font-bold shadow-pill transition-all hover:scale-[1.02] active:scale-95 group"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </TransitionLink>
            </div>
          </div>
        </ScrollRevealCard>
      </section>

      {/* Bottom Back Navigation */}
      <div className="section-container flex justify-center">
        <ScrollRevealCard delayMs={140}>
          <TransitionLink
            href="/#google-student-ambassador"
            transitionLabel="Returning to Portfolio"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFF2F1] dark:bg-[#0F1520] border border-[#FFD6D3] dark:border-white/[0.10] text-xs sm:text-sm font-semibold text-[#111827] dark:text-slate-200 hover:text-[#FF5757] dark:hover:text-[#FF8080] hover:-translate-x-0.5 transition-all shadow-sm group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Portfolio</span>
          </TransitionLink>
        </ScrollRevealCard>
      </div>
    </main>
  );
}
