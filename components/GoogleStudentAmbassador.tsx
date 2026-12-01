import Image from "next/image";
import { googleStudentAmbassadorData } from "@/lib/portfolio-data";
import { siteConfig } from "@/lib/site-config";
import { TransitionLink } from "./PageTransitionProvider";
import {
  Award,
  ArrowRight,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
  GraduationCap,
} from "lucide-react";

export default function GoogleStudentAmbassador() {
  return (
    <section
      id="google-student-ambassador"
      aria-labelledby="google-student-ambassador-heading"
      className="relative bg-white dark:bg-[#080B12] transition-colors duration-200 overflow-hidden"
    >
      <div className="section-container">
        <div className="w-full border-t border-[#F3F4F6] dark:border-white/[0.10]" />
      </div>

      <div className="section-container py-16 sm:py-24 lg:py-28">
        {/* Top Section Header: Small badge cleanly above her photo & content on all screen sizes */}
        <div className="max-w-3xl mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFE6E4] dark:bg-[#FF6B6B]/12 dark:border dark:border-[#FF6B6B]/30 text-[#FF5757] dark:text-[#FF8080] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-5 sm:mb-6">
            <Award className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
            <span>{googleStudentAmbassadorData.badge}</span>
          </div>

          <h2
            id="google-student-ambassador-heading"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#111827] dark:text-white tracking-tight leading-[1.15]"
          >
            Google Student{" "}
            <span className="text-[#FF5757] dark:text-[#FF7D77]">
              Ambassador
            </span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base font-medium text-[#6B7280] dark:text-slate-400">
            Campus leadership, peer learning &amp; developer community growth.
          </p>
        </div>

        {/* Unique Open Editorial Split Layout: Separate Content (Left) & Separate Layered Portrait (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT on Desktop / BELOW Photo on Mobile: Standalone Text Content Area */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 order-2 lg:order-1 min-w-0">
            {/* Narrative Paragraph */}
            <p className="text-sm sm:text-base text-[#4B5563] dark:text-slate-300 leading-relaxed max-w-2xl">
              {googleStudentAmbassadorData.summary}
            </p>

            {/* Separate Bento Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5 pt-1 max-w-xl">
              <div className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-[#FAFAFA] dark:bg-[#0F1520] border border-[#E5E7EB]/90 dark:border-white/[0.10] shadow-subtle hover:border-[#FFD1CD] dark:hover:border-[#FF6B6B]/35 transition-colors min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#FFE6E4] dark:bg-[#FF6B6B]/15 text-[#FF5757] dark:text-[#FF8080] flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF] dark:text-slate-400">
                    Selected Cohort
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#111827] dark:text-white break-words">
                    {googleStudentAmbassadorData.semesterLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-[#FAFAFA] dark:bg-[#0F1520] border border-[#E5E7EB]/90 dark:border-white/[0.10] shadow-subtle hover:border-[#FFD1CD] dark:hover:border-[#FF6B6B]/35 transition-colors min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#FFE6E4] dark:bg-[#FF6B6B]/15 text-[#FF5757] dark:text-[#FF8080] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF] dark:text-slate-400">
                    Institution
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#111827] dark:text-white break-words">
                    AVPTI GTU College, Rajkot
                  </p>
                </div>
              </div>
            </div>

            {/* Focus Areas List */}
            <div className="pt-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] dark:text-slate-400 block mb-2.5">
                Core Focus Areas
              </span>
              <div className="flex flex-wrap gap-2">
                {googleStudentAmbassadorData.responsibilities.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-white dark:bg-[#0F1520] border border-[#E5E7EB] dark:border-white/[0.10] text-[#1F2937] dark:text-slate-100 font-medium shadow-subtle"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5757] dark:text-[#FF8080] flex-shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Journey Redirect Button */}
            <div className="pt-2 sm:pt-3 flex flex-wrap items-center gap-4">
              <TransitionLink
                href="/google-student-ambassador"
                transitionLabel="Google Student Ambassador Journey"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#FF5757] hover:bg-[#E83E3E] text-white text-xs sm:text-sm font-bold shadow-pill dark:shadow-[0_4px_24px_rgba(255,107,107,0.45)] transition-all hover:scale-[1.02] active:scale-95 text-center group"
              >
                <span>Explore Google Student Ambassador Journey</span>
                <ArrowRight className="w-4 h-4 flex-shrink-0 transition-transform group-hover:translate-x-1" />
              </TransitionLink>
            </div>
          </div>

          {/* RIGHT on Desktop / ABOVE Content on Mobile: Standalone Layered Photo Stage */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-full max-w-[270px] sm:max-w-[340px] mx-auto lg:mx-0 py-3 px-2 sm:px-0">
              {/* Soft Ambient Halo Behind Photo */}
              <div
                className="absolute -inset-3 sm:-inset-4 rounded-[2.5rem] bg-gradient-to-tr from-[#FFE6E4]/80 via-[#FFD1CD]/40 to-transparent dark:from-[#FF6B6B]/20 dark:via-[#FF8080]/10 dark:to-transparent blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Offset Tilted Accent Frame */}
              <div className="relative -rotate-1 sm:-rotate-2 rounded-[1.75rem] sm:rounded-[2rem] bg-[#FFE6E4] dark:bg-[#141B2D] border border-[#FFD1CD] dark:border-[#FF6B6B]/30 p-1.5 sm:p-2.5 shadow-card transition-transform duration-500 hover:rotate-0">
                {/* Upright Photo Frame */}
                <div className="relative rotate-1 sm:rotate-2 aspect-[4/5] w-full rounded-[1.45rem] sm:rounded-[1.65rem] overflow-hidden bg-white dark:bg-[#0F1520] border-2 border-white dark:border-white/[0.12] shadow-xl group transition-transform duration-500 hover:rotate-0">
                  <Image
                    src={siteConfig.portraitPath}
                    alt="Bansi Jethava — Google Student Ambassador (2026 Semester 2)"
                    fill
                    sizes="(max-width: 640px) 270px, (max-width: 1024px) 340px, 360px"
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Floating Top-Right Campus Tag */}
              <div className="hidden sm:flex items-center gap-2 absolute -top-1 -right-4 z-20 px-3.5 py-2 rounded-full bg-white/95 dark:bg-[#0F1520]/95 backdrop-blur-md border border-[#E5E7EB] dark:border-white/[0.12] shadow-lg">
                <GraduationCap className="w-4 h-4 text-[#FF5757] dark:text-[#FF8080]" />
                <span className="text-xs font-bold text-[#111827] dark:text-white whitespace-nowrap">
                  2026 Cohort
                </span>
              </div>

              {/* Floating Bottom-Left Glassmorphic Role Badge */}
              <div className="absolute -bottom-2 inset-x-3 sm:inset-x-auto sm:-left-6 z-20 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl bg-white/95 dark:bg-[#0F1520]/95 backdrop-blur-xl border border-[#FFE6E4] dark:border-white/[0.14] shadow-glass dark:shadow-[0_12px_36px_rgba(0,0,0,0.8)] flex items-center gap-2.5 sm:gap-3 sm:max-w-[260px]">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#FF5757] to-[#E83E3E] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#FF5757] dark:text-[#FF8080] truncate">
                    {googleStudentAmbassadorData.semesterLabel}
                  </p>
                  <p className="text-xs font-extrabold text-[#111827] dark:text-white truncate mt-1">
                    Google Student Ambassador
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
