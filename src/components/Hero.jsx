import { ArrowRight, Download, Mail, MapPin, Code2, Sparkles } from 'lucide-react';
import { OTHER_PROJECTS, PROFILE, TASK_TRACKS } from '../data/portfolioData';

export default function Hero() {
  const totalTasksCount = [...TASK_TRACKS.frontend, ...TASK_TRACKS.backend].reduce(
    (sum, subject) => sum + subject.tasks.length,
    0
  );
  const totalProjectsCount = 1 + OTHER_PROJECTS.length;
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F7FA] text-[#171717] pt-8 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Flowing Electric Lavender + Lemon Yellow Silk Ribbons (Inspired by Reference Screenshot) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft radial glows */}
        <div className="absolute -top-24 right-[-6%] h-[420px] w-[420px] rounded-full bg-[#A66BFF]/30 blur-[110px]" />
        <div className="absolute bottom-[-12%] left-[18%] h-[360px] w-[460px] rounded-full bg-[#FFF21A]/45 blur-[115px]" />

        {/* Flowing SVG wave ribbons */}
        <svg
          className="animate-ribbon absolute -bottom-8 left-0 w-full min-w-[900px] h-[340px] sm:h-[420px] opacity-90"
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="ribbonLav" x1="0%" y1="50%" x2="100%" y2="20%">
              <stop offset="0%" stopColor="#A66BFF" stopOpacity="0.05" />
              <stop offset="45%" stopColor="#A66BFF" stopOpacity="0.45" />
              <stop offset="85%" stopColor="#FFF21A" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#A66BFF" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="ribbonYel" x1="0%" y1="80%" x2="100%" y2="10%">
              <stop offset="0%" stopColor="#FFF21A" stopOpacity="0.1" />
              <stop offset="40%" stopColor="#FFF21A" stopOpacity="0.6" />
              <stop offset="80%" stopColor="#A66BFF" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#FFF21A" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <path
            d="M-60,330 C180,220 340,390 610,275 C880,160 1070,80 1500,195 L1500,420 L-60,420 Z"
            fill="url(#ribbonLav)"
          />
          <path
            d="M-40,360 C240,295 450,185 730,270 C1010,355 1210,130 1500,225 L1500,420 L-40,420 Z"
            fill="url(#ribbonYel)"
          />
          <path
            d="M0,315 C280,245 480,355 770,220 C1040,95 1240,175 1480,120"
            stroke="#A66BFF"
            strokeOpacity="0.45"
            strokeWidth="2.5"
          />
          <path
            d="M0,350 C310,290 540,195 840,285 C1110,365 1290,190 1480,240"
            stroke="#FFF21A"
            strokeOpacity="0.85"
            strokeWidth="3"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Typography & Actions */}
        <div className="lg:col-span-7 space-y-6">
          <div className="animate-fade-up inline-flex items-center gap-3">
            <span className="text-xs font-mono-code font-semibold uppercase tracking-[0.22em] text-[#171717]/75">
              {PROFILE.role}
            </span>
            <span className="h-[1.5px] w-12 bg-[#171717]/40" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A66BFF]/40 bg-[#A66BFF]/10 px-3 py-1 text-xs font-semibold text-[#5E28B8]">
              <Sparkles className="h-3.5 w-3.5 text-[#A66BFF]" />
              Open to Opportunities
            </span>
          </div>

          <h1 className="animate-fade-up font-display text-[2.35rem] leading-[1.08] font-extrabold tracking-tight text-[#171717] sm:text-6xl lg:text-[4.15rem] lg:leading-[1.03]">
            R. Dhinesh{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[#171717] via-[#4A2191] to-[#A66BFF] bg-clip-text text-transparent">
                Kumar
              </span>
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 right-0 h-3 sm:h-3.5 -rotate-1 rounded-full bg-[#FFF21A] -z-0"
              />
            </span>
          </h1>

          <div className="animate-fade-up-delay-1 flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-semibold text-[#171717]/80">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-3.5 py-1.5 text-[#FFF21A]">
              <Code2 className="h-4 w-4 shrink-0" />
              Frontend &amp; React Developer
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/15 bg-white/80 px-3.5 py-1.5 backdrop-blur-sm">
              <MapPin className="h-4 w-4 shrink-0 text-[#A66BFF]" />
              {PROFILE.location}
            </span>
          </div>

          <p className="animate-fade-up-delay-1 max-w-2xl text-sm sm:text-lg leading-relaxed text-[#171717]/80">
            {PROFILE.intro}
          </p>

          {/* Hero CTA Buttons */}
          <div className="animate-fade-up-delay-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
            <a
              href={PROFILE.resumeUrl}
              download="Dhinesh_Kumar_R_Resume.pdf"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FFF21A] px-6 py-3.5 text-sm font-extrabold text-[#171717] shadow-[0_12px_30px_rgba(255,242,26,0.45)] ring-1 ring-[#171717]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#171717] hover:text-[#FFF21A]"
            >
              <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              Download Resume
            </a>

            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 text-sm font-bold text-[#F8F7FA] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A66BFF] hover:text-[#171717]"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#A66BFF] bg-white/85 px-6 py-3 text-sm font-bold text-[#171717] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A66BFF]/15"
            >
              <Mail className="h-4 w-4 text-[#A66BFF]" />
              Contact Me
            </a>
          </div>

          {/* Quick Verified Highlights */}
          <div className="animate-fade-up-delay-2 grid max-w-xl grid-cols-3 gap-2.5 sm:gap-3 pt-4">
            <div className="rounded-2xl border border-[#171717]/10 bg-white/80 p-3 sm:p-3.5 backdrop-blur-md shadow-sm">
              <p className="font-display text-xl sm:text-2xl font-extrabold text-[#171717]">{totalTasksCount}</p>
              <p className="text-[11px] sm:text-xs font-medium text-[#171717]/70">Daily Tasks</p>
            </div>
            <div className="rounded-2xl border border-[#A66BFF]/30 bg-white/80 p-3 sm:p-3.5 backdrop-blur-md shadow-sm">
              <p className="font-display text-xl sm:text-2xl font-extrabold text-[#171717]">{totalProjectsCount}</p>
              <p className="text-[11px] sm:text-xs font-medium text-[#171717]/70">Web Projects</p>
            </div>
            <div className="rounded-2xl border border-[#FFF21A] bg-[#171717] p-3 sm:p-3.5 text-[#F8F7FA] shadow-sm">
              <p className="font-display text-xl sm:text-2xl font-extrabold text-[#FFF21A]">React</p>
              <p className="text-[11px] sm:text-xs font-medium text-[#F8F7FA]/75">+ SQL Stack</p>
            </div>
          </div>
        </div>

        {/* Right Profile Photo with Lavender & Yellow Gradient Aura */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="animate-float-slow relative w-full max-w-[360px] sm:max-w-[400px]">
            {/* Creative Lavender & Yellow Gradient Halo */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-[#A66BFF] via-[#FFF21A] to-[#A66BFF] opacity-75 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-1.5 rounded-[2.25rem] bg-gradient-to-br from-[#FFF21A] via-[#A66BFF] to-[#171717] opacity-90"
            />

            {/* Main Dark Charcoal Portrait Card */}
            <div className="relative overflow-hidden rounded-[2rem] bg-[#171717] p-3 shadow-2xl">
              <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-[#A66BFF]/25 to-[#171717]">
                <img
                  src={PROFILE.photoUrl}
                  alt="R. Dhinesh Kumar — Full Stack Developer"
                  className="aspect-[4/4.5] w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171717] via-[#171717]/75 to-transparent p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-lg font-bold text-[#F8F7FA]">
                        {PROFILE.name}
                      </p>
                      <p className="text-xs font-mono-code text-[#FFF21A]">
                        React • JavaScript • SQL • UI
                      </p>
                    </div>
                    <span className="h-3 w-3 rounded-full bg-[#FFF21A] shadow-[0_0_12px_#FFF21A]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:-left-6 rounded-2xl border border-[#A66BFF]/50 bg-[#171717]/95 px-4 py-2.5 text-[#F8F7FA] shadow-xl backdrop-blur-md">
              <p className="text-[11px] font-mono-code uppercase tracking-wider text-[#A66BFF]">
                Featured Build
              </p>
              <p className="text-sm font-bold text-[#FFF21A]">TripNest 2.0 (Live)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
