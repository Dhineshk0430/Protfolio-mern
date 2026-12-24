import { useEffect, useState } from 'react';
import { ArrowRight, Download, Mail, MapPin, Code2, Sparkles } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollMotion';
import { OTHER_PROJECTS, PROFILE, SKILLS, TASK_TRACKS } from '../data/portfolioData';

function useCountUp(target, duration = 900) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let rafId;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return count;
}

const MARQUEE_ITEMS = [
  ...SKILLS.map((s) => s.name),
  'TripNest 2.0',
  'Responsive UI',
  'Clean Architecture',
];

export default function Hero() {
  const { ref: heroRef, progress: scrollP } = useScrollProgress();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const totalTasksCount = [...TASK_TRACKS.frontend, ...TASK_TRACKS.backend].reduce(
    (sum, subject) => sum + subject.tasks.length,
    0
  );
  const totalProjectsCount = 1 + OTHER_PROJECTS.length;

  const animatedTasks = useCountUp(totalTasksCount, 950);
  const animatedProjects = useCountUp(totalProjectsCount, 750);

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 10,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative overflow-hidden bg-[#F8F7FA] text-[#171717] pt-8 sm:pt-16 lg:pt-20"
    >
      {/* Flowing Electric Lavender + Lemon Yellow Silk Ribbons with Scroll Parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          transform: `translate3d(0, ${(scrollP * 36).toFixed(1)}px, 0) scale(${(
            1 +
            scrollP * 0.04
          ).toFixed(3)})`,
        }}
      >
        <div className="animate-orb absolute -top-24 right-[-6%] h-[420px] w-[420px] rounded-full bg-[#A66BFF]/30 blur-[110px]" />
        <div
          className="animate-orb absolute bottom-[10%] left-[12%] h-[340px] w-[440px] rounded-full bg-[#FFF21A]/45 blur-[115px]"
          style={{ animationDelay: '3s' }}
        />

        <svg
          className="animate-ribbon absolute bottom-10 left-0 w-full min-w-[900px] h-[320px] sm:h-[400px] opacity-90"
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

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 sm:pb-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-24">
        {/* Left Typography & Actions */}
        <div className="lg:col-span-7 space-y-6">
          <div className="animate-fade-up inline-flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono-code font-semibold uppercase tracking-[0.22em] text-[#171717]/75">
              {PROFILE.role}
            </span>
            <span className="h-[1.5px] w-10 bg-[#171717]/35" />
            <span className="inline-flex items-center gap-2 rounded-full border border-[#A66BFF]/40 bg-[#A66BFF]/10 px-3 py-1 text-xs font-semibold text-[#5E28B8]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A66BFF] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6D28D9]" />
              </span>
              Open to Opportunities
            </span>
          </div>

          <h1 className="animate-fade-up font-display text-[2.35rem] leading-[1.08] font-extrabold tracking-tight text-[#171717] sm:text-6xl lg:text-[4.15rem] lg:leading-[1.04]">
            R. Dhinesh{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[#171717] via-[#4A2191] to-[#A66BFF] bg-clip-text text-transparent">
                Kumar
              </span>
              <span
                aria-hidden="true"
                className="animate-underline absolute -bottom-1 left-0 right-0 h-3 sm:h-3.5 rounded-full bg-[#FFF21A] -z-0"
              />
            </span>
          </h1>

          <div className="animate-fade-up-delay-1 flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-semibold text-[#171717]/80">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-3.5 py-1.5 text-[#FFF21A] shadow-sm transition-transform duration-300 hover:scale-105">
              <Code2 className="h-4 w-4 shrink-0" />
              Frontend &amp; React Developer
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/15 bg-white/80 px-3.5 py-1.5 backdrop-blur-sm transition-all duration-300 hover:border-[#A66BFF]">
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
              className="btn-shimmer group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FFF21A] px-6 py-3.5 text-sm font-bold text-[#171717] shadow-[0_12px_30px_rgba(255,242,26,0.45)] ring-1 ring-[#171717]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#171717] hover:text-[#FFF21A]"
            >
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
              Download Resume
            </a>

            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 text-sm font-semibold text-[#F8F7FA] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#A66BFF] hover:text-[#171717]"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#A66BFF] bg-white/85 px-6 py-3 text-sm font-semibold text-[#171717] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#A66BFF]/15"
            >
              <Mail className="h-4 w-4 text-[#A66BFF]" />
              Contact Me
            </a>
          </div>

          {/* Animated Count-Up Highlights */}
          <div className="animate-fade-up-delay-2 grid max-w-xl grid-cols-3 gap-2.5 sm:gap-3 pt-4">
            <div className="rounded-2xl border border-[#171717]/10 bg-white/85 p-3 sm:p-4 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A66BFF]">
              <p className="font-display text-xl sm:text-2xl font-extrabold text-[#171717] tabular-nums">
                {animatedTasks}
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-[#171717]/70">Daily Tasks</p>
            </div>
            <div className="rounded-2xl border border-[#A66BFF]/30 bg-white/85 p-3 sm:p-4 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A66BFF]">
              <p className="font-display text-xl sm:text-2xl font-extrabold text-[#171717] tabular-nums">
                {animatedProjects}
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-[#171717]/70">Web Projects</p>
            </div>
            <div className="rounded-2xl border border-[#FFF21A] bg-[#171717] p-3 sm:p-4 text-[#F8F7FA] shadow-sm transition-all duration-300 hover:-translate-y-1">
              <p className="font-display text-xl sm:text-2xl font-extrabold text-[#FFF21A]">React</p>
              <p className="text-[11px] sm:text-xs font-medium text-[#F8F7FA]/75">+ SQL Stack</p>
            </div>
          </div>
        </div>

        {/* Right Profile Photo with 3D Tilt + Animated Lavender & Yellow Gradient Aura */}
        <div className="lg:col-span-5 flex justify-center" style={{ perspective: '1100px' }}>
          <div
            onMouseMove={handleCardMouseMove}
            onMouseLeave={resetTilt}
            style={{
              transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
            }}
            className="animate-float-slow relative w-full max-w-[360px] sm:max-w-[400px] group transition-transform duration-200 ease-out"
          >
            <div
              aria-hidden="true"
              className="animate-halo absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-[#A66BFF] via-[#FFF21A] to-[#A66BFF] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="animate-gradient absolute -inset-1.5 rounded-[2.25rem] bg-gradient-to-br from-[#FFF21A] via-[#A66BFF] to-[#171717] opacity-90"
            />

            <div className="relative overflow-hidden rounded-[2rem] bg-[#171717] p-3 shadow-2xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 242, 26, 0.22), transparent 65%)`,
                }}
              />
              <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-[#A66BFF]/25 to-[#171717]">
                <img
                  src={PROFILE.photoUrl}
                  alt="R. Dhinesh Kumar — Full Stack Developer"
                  className="aspect-[4/4.5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171717] via-[#171717]/80 to-transparent p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-lg font-bold text-[#F8F7FA]">
                        {PROFILE.name}
                      </p>
                      <p className="text-xs font-mono-code text-[#FFF21A]">
                        React • JavaScript • SQL • UI
                      </p>
                    </div>
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFF21A] opacity-75" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-[#FFF21A] shadow-[0_0_12px_#FFF21A]" />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:-left-6 rounded-2xl border border-[#A66BFF]/50 bg-[#171717]/95 px-4 py-2.5 text-[#F8F7FA] shadow-xl backdrop-blur-md transition-transform duration-300 group-hover:translate-y-[-3px]">
              <p className="flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-wider text-[#A66BFF]">
                <Sparkles className="h-3 w-3 text-[#FFF21A]" />
                Featured Build
              </p>
              <p className="text-sm font-bold text-[#FFF21A]">TripNest 2.0 (Live)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Smooth Tech Stack Ticker Strip */}
      <div className="marquee-wrapper relative z-10 border-y border-[#A66BFF]/30 bg-[#171717] py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-xs sm:text-sm font-mono-code font-semibold uppercase tracking-widest text-[#F8F7FA]/85">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 shrink-0">
              <span className="transition-colors hover:text-[#FFF21A]">{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#A66BFF]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
