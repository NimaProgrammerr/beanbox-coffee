import {
  Activity,
  ArrowRight,
  Cpu,
  Play,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

function Hero() {
  const { t, direction } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#080b0d] px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-12 xl:px-16"
    >
      {/* =========================================================
          BACKGROUND
      ========================================================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Main teal glow */}
        <div className="absolute left-[55%] top-[35%] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#20b2a6]/10 blur-[140px]" />

        {/* Secondary glow */}
        <div className="absolute bottom-[-15%] left-[15%] h-[400px] w-[400px] rounded-full bg-[#20b2a6]/5 blur-[120px]" />

        {/* Radial gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(32,178,166,0.10),transparent_35%)]" />

        {/* Small decorative particles */}
        <div className="absolute right-[12%] top-[24%] h-2 w-2 rounded-full bg-[#20b2a6] opacity-70 shadow-[0_0_20px_rgba(32,178,166,0.8)] pulse-glow" />

        <div className="absolute left-[10%] top-[35%] h-1.5 w-1.5 rounded-full bg-white/30 float-slow" />

        <div className="absolute bottom-[20%] right-[25%] h-1.5 w-1.5 rounded-full bg-[#20b2a6]/60 float-medium" />

        {/* Grid-like atmosphere */}
        <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:70px_70px]" />
      </div>

      {/* =========================================================
          CONTENT
      ========================================================= */}

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10 xl:gap-14">

          {/* =====================================================
              LEFT / TEXT
          ===================================================== */}

          <div className="hero-content relative z-10 max-w-2xl">

            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-xs text-white/60 backdrop-blur-xl sm:text-sm">
              <Sparkles
                size={15}
                className="text-[#20b2a6]"
              />

              <span>{t.hero.badge}</span>
            </div>

            {/* Heading */}
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
              {t.hero.title}
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-xl text-base leading-8 text-white/50 sm:text-lg">
              {t.hero.description}
            </p>

            {/* =================================================
                BUTTONS
            ================================================= */}

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">

              {/* Explore */}
              <a
                href="#machine"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#20b2a6] px-6 py-3.5 text-sm font-semibold text-[#061011] shadow-[0_10px_35px_rgba(32,178,166,0.12)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#28c5b8] hover:shadow-[0_15px_40px_rgba(32,178,166,0.2)]"
              >
                <span>{t.hero.explore}</span>

                <ArrowRight
                  size={17}
                  className={`transition-transform duration-300 ${
                    direction === "rtl"
                      ? "group-hover:-translate-x-1"
                      : "group-hover:translate-x-1"
                  }`}
                />
              </a>

              {/* Watch */}
              <a
                href="#robot"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-white/75 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 transition duration-300 group-hover:bg-[#20b2a6] group-hover:text-[#061011]">
                  <Play
                    size={11}
                    fill="currentColor"
                  />
                </span>

                <span>{t.hero.watch}</span>
              </a>
            </div>

            {/* =================================================
                STATS
            ================================================= */}

            <div className="mt-11 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-7 sm:mt-12 sm:gap-5">

              {/* 24/7 */}
              <div>
                <p className="text-lg font-semibold text-white sm:text-xl">
                  24/7
                </p>

                <p className="mt-1 max-w-[110px] text-[11px] leading-5 text-white/35 sm:text-sm">
                  {t.hero.autonomous}
                </p>
              </div>

              {/* AI */}
              <div
                className={
                  direction === "rtl"
                    ? "border-r border-white/10 pr-3 sm:pr-5"
                    : "border-l border-white/10 pl-3 sm:pl-5"
                }
              >
                <p className="text-lg font-semibold text-white sm:text-xl">
                  AI
                </p>

                <p className="mt-1 max-w-[110px] text-[11px] leading-5 text-white/35 sm:text-sm">
                  {t.hero.intelligent}
                </p>
              </div>

              {/* Drinks */}
              <div
                className={
                  direction === "rtl"
                    ? "border-r border-white/10 pr-3 sm:pr-5"
                    : "border-l border-white/10 pl-3 sm:pl-5"
                }
              >
                <p className="text-lg font-semibold text-white sm:text-xl">
                  +20
                </p>

                <p className="mt-1 max-w-[110px] text-[11px] leading-5 text-white/35 sm:text-sm">
                  {t.hero.beverages}
                </p>
              </div>
            </div>
          </div>

          {/* =====================================================
              RIGHT / ROBOT VIDEO
          ===================================================== */}

          <div className="relative mx-auto w-full max-w-2xl">

            {/* Glow behind video */}
            <div className="absolute left-1/2 top-1/2 h-[65%] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#20b2a6]/10 blur-[110px]" />

            {/* Main video container */}
            <div className="hero-machine relative">

              <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1012] shadow-[0_35px_100px_rgba(0,0,0,0.65)]">

                {/* =================================================
                    VIDEO
                ================================================= */}

                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  poster="/images/machine/machine-main-2.png"
                  className="h-auto max-h-[760px] w-full object-contain transition duration-700"
                >
                  <source
                    src={`${import.meta.env.BASE_URL}videos/beanbox-robot-working-15s-browser.mp4`}
                    type="video/mp4"
                  />

                  Your browser does not support the video tag.
                </video>

                {/* =================================================
                    VIDEO OVERLAY
                ================================================= */}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/[0.04]" />

                {/* Top cinematic gradient */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/25 to-transparent" />

                {/* Scanning line */}
                <div className="scanning-line pointer-events-none absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#20b2a6] to-transparent opacity-60" />

                {/* =================================================
                    ROBOT ACTIVE STATUS
                ================================================= */}

                <div className="absolute bottom-5 left-5 z-20 rounded-2xl border border-white/10 bg-[#080b0d]/85 px-4 py-3 shadow-2xl backdrop-blur-xl">
                  <div className="flex items-center gap-3">

                    {/* Status dot */}
                    <div className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#20b2a6] opacity-60" />

                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#20b2a6] shadow-[0_0_12px_rgba(32,178,166,0.8)]" />
                    </div>

                    <div>
                      <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
                        <Cpu
                          size={12}
                          className="text-[#20b2a6]"
                        />

                        BeanBox Robot
                      </p>

                      <p className="mt-0.5 flex items-center gap-1 text-[10px] text-white/40">
                        <Activity size={10} />

                        Autonomous Coffee System
                      </p>
                    </div>
                  </div>
                </div>

                {/* =================================================
                    LIVE BADGE
                ================================================= */}

                <div className="absolute right-5 top-5 z-20 hidden items-center gap-2 rounded-full border border-white/10 bg-black/45 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/60 backdrop-blur-md sm:flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#20b2a6] shadow-[0_0_8px_rgba(32,178,166,0.9)]" />

                  Live Robot
                </div>

                {/* =================================================
                    CORNER DECORATION
                ================================================= */}

                <div className="pointer-events-none absolute bottom-5 right-5 hidden h-14 w-14 rounded-full border border-[#20b2a6]/20 sm:block">
                  <div className="absolute inset-2 rounded-full border border-white/5" />

                  <div className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#20b2a6] shadow-[0_0_12px_rgba(32,178,166,0.8)]" />
                </div>
              </div>

              {/* =================================================
                  FLOATING INFO CARD
              ================================================= */}

              <div className="float-medium absolute -bottom-5 -right-3 z-30 hidden rounded-2xl border border-white/10 bg-[#0b1012]/90 px-4 py-3 shadow-2xl backdrop-blur-xl lg:block">
                <div className="flex items-center gap-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#20b2a6]/10 text-[#20b2a6]">
                    <Activity size={17} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-white">
                      Robot Active
                    </p>

                    <p className="mt-0.5 text-[10px] text-white/40">
                      Preparing your coffee
                    </p>
                  </div>
                </div>
              </div>

              {/* =================================================
                  DECORATIVE LIGHT
              ================================================= */}

              <div className="absolute -left-5 top-[18%] hidden h-20 w-20 rounded-full border border-[#20b2a6]/10 lg:block">
                <div className="absolute inset-2 rounded-full border border-white/5" />

                <div className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#20b2a6] shadow-[0_0_12px_rgba(32,178,166,0.8)]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          BOTTOM SCROLL INDICATOR
      ========================================================= */}

      <a
        href="#machine"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/25 transition hover:text-white/60 sm:flex"
      >
        <span>Scroll</span>

        <span className="h-8 w-px bg-gradient-to-b from-[#20b2a6]/60 to-transparent" />
      </a>
    </section>
  );
}

export default Hero;