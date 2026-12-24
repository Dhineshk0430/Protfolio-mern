import { Code2, Layers, Rocket, Sparkles, Terminal } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollMotion';

const BUILD_STAGES = [
  {
    step: '01',
    tag: 'ARCHITECTURE & UI',
    title: 'Design Systems & Component Blueprint',
    summary:
      'Structuring semantic HTML5, responsive Tailwind CSS / Bootstrap grids, and high-contrast visual hierarchies.',
    codeLines: [
      '<section className="hero-stage">',
      '  <ThemePalette primary="#FFF21A" accent="#A66BFF" />',
      '  <ResponsiveGrid cols={{ base: 1, lg: 12 }} />',
      '</section>',
    ],
    metricLabel: 'UI Precision',
    metricValue: 'Mobile-First',
    icon: Layers,
  },
  {
    step: '02',
    tag: 'INTERACTIVE LOGIC',
    title: 'JavaScript ES6+ & React State Flow',
    summary:
      'Engineering modular React hooks, dynamic routing, controlled forms, closures, and real-time DOM interactions.',
    codeLines: [
      'const [tasks, setTasks] = useState(TASK_TRACKS);',
      'const activeFolder = useMemo(() =>',
      '  findSubject(selectedId), [selectedId]);',
      'return <FolderExplorer data={activeFolder} />;',
    ],
    metricLabel: 'State Engine',
    metricValue: 'React + Vite',
    icon: Code2,
  },
  {
    step: '03',
    tag: 'DATA & FULL STACK',
    title: 'SQL Modeling & Multi-Portal Workflows',
    summary:
      'Connecting structured SQL schemas and multi-role journeys (Customer, Partner, Admin) as in TripNest 2.0.',
    codeLines: [
      'SELECT district, service_type, status',
      'FROM tripnest_bookings',
      'WHERE state = "Tamil Nadu" AND verified = true',
      'ORDER BY created_at DESC;',
    ],
    metricLabel: 'Coverage',
    metricValue: '38 Districts',
    icon: Terminal,
  },
  {
    step: '04',
    tag: 'SHIP TO PRODUCTION',
    title: 'Optimize, Verify & Deploy Live',
    summary:
      'Running production Vite builds, verifying asset integrity across viewports, and deploying live on Vercel & Netlify.',
    codeLines: [
      '$ npm run build',
      '✓ 1639 modules transformed -> dist/',
      '✓ Deployed: trip-nest-project.vercel.app',
      '✓ Status: Live & Responsive',
    ],
    metricLabel: 'Delivery',
    metricValue: 'Production Live',
    icon: Rocket,
  },
];

export default function ScrollShowcase() {
  const { ref, progress } = useScrollProgress();

  const activeIndex = Math.min(3, Math.floor(progress * 4));
  const stage = BUILD_STAGES[activeIndex];
  const StageIcon = stage.icon;

  const tiltX = (0.5 - progress) * 7;
  const scale = 0.96 + Math.sin(progress * Math.PI) * 0.04;
  const glowX = 15 + progress * 70;

  return (
    <section
      ref={ref}
      aria-label="Scroll-Driven Developer Workflow"
      className="relative bg-[#171717] text-[#F8F7FA] min-h-[175vh] sm:min-h-[200vh] overflow-x-clip border-b border-white/10"
    >
      {/* Sticky Cinematic Frame */}
      <div className="sticky top-14 sm:top-16 min-h-[calc(100vh-4rem)] flex items-center py-6 sm:py-12">
        {/* Dynamic Scroll-Scrubbed Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at ${glowX}% 45%, rgba(166, 107, 255, 0.22), transparent 65%), radial-gradient(420px circle at ${100 - glowX}% 65%, rgba(255, 242, 26, 0.14), transparent 65%)`,
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header + Live Scrub Progress Bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A66BFF]/45 bg-[#A66BFF]/15 px-3 py-1 text-[11px] sm:text-xs font-mono-code font-semibold uppercase tracking-widest text-[#C69EFF]">
                <Sparkles className="h-3.5 w-3.5 text-[#FFF21A]" />
                Scroll-Driven Build Reel
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                How I Engineer{' '}
                <span className="text-[#FFF21A]">Ideas Into Reality</span>
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-end shrink-0">
              <span className="font-mono-code text-xs text-[#F8F7FA]/65">
                FRAME <strong className="text-[#FFF21A]">{stage.step}</strong> / 04
              </span>
              <div className="h-2 w-24 sm:w-36 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FFF21A] to-[#A66BFF] transition-[width] duration-150"
                  style={{ width: `${Math.max(12, progress * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Main 2-Column Scroll-Scrubbed Stage */}
          <div className="mt-5 sm:mt-8 grid items-center gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Mobile Compact Stepper + Active Stage Card (< lg) */}
            <div className="min-w-0 lg:hidden space-y-3">
              <div className="grid grid-cols-4 gap-1.5">
                {BUILD_STAGES.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={item.step}
                      className={`rounded-xl border px-2 py-2 text-center font-mono-code text-[11px] font-bold transition-all ${
                        isActive
                          ? 'border-[#FFF21A] bg-[#FFF21A] text-[#171717]'
                          : idx < activeIndex
                          ? 'border-[#A66BFF]/50 bg-[#A66BFF]/15 text-[#C69EFF]'
                          : 'border-white/10 bg-[#1B1B1B] text-white/50'
                      }`}
                    >
                      {item.step}
                    </div>
                  );
                })}
              </div>
              <div className="rounded-2xl border border-[#FFF21A]/80 bg-[#212121] p-4 shadow-lg">
                <p className="font-mono-code text-[11px] font-bold text-[#FFF21A]">
                  {stage.step} — {stage.tag}
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-[#F8F7FA]">
                  {stage.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#F8F7FA]/75">
                  {stage.summary}
                </p>
              </div>
            </div>

            {/* Desktop Full 4-Stage Rail (>= lg) */}
            <div className="hidden lg:block lg:col-span-5 min-w-0 space-y-2.5">
              {BUILD_STAGES.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx < activeIndex;
                return (
                  <div
                    key={item.step}
                    className={`rounded-2xl border p-4 transition-all duration-300 ${
                      isActive
                        ? 'border-[#FFF21A] bg-[#212121] shadow-[0_12px_36px_rgba(166,107,255,0.22)] translate-x-2'
                        : isPast
                        ? 'border-[#A66BFF]/40 bg-[#1B1B1B]/80 opacity-80'
                        : 'border-white/10 bg-[#161616] opacity-55'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono-code text-xs font-bold ${
                          isActive ? 'text-[#FFF21A]' : 'text-[#A66BFF]'
                        }`}
                      >
                        {item.step} — {item.tag}
                      </span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#FFF21A] shadow-[0_0_10px_#FFF21A]" />
                      )}
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-[#F8F7FA]">
                      {item.title}
                    </h3>
                    {isActive && (
                      <p className="mt-1.5 text-sm leading-relaxed text-[#F8F7FA]/75 animate-card-pop">
                        {item.summary}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Scrubbed 3D Cinematic Code-to-Product Stage */}
            <div className="lg:col-span-7 min-w-0" style={{ perspective: '1200px' }}>
              <div
                className="relative overflow-hidden rounded-3xl border border-[#A66BFF]/50 bg-[#121212] p-4 sm:p-7 shadow-[0_28px_80px_rgba(0,0,0,0.75)] transition-transform duration-150 ease-out"
                style={{
                  transform: `rotateX(${tiltX.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                }}
              >
                {/* Window Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FFF21A]" />
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#A66BFF]" />
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-white/25" />
                    <span className="ml-1.5 truncate font-mono-code text-[11px] sm:text-xs text-[#F8F7FA]/65">
                      dhinesh-build-pipeline.jsx
                    </span>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#FFF21A]/15 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-mono-code font-bold text-[#FFF21A]">
                    {stage.metricValue}
                  </span>
                </div>

                {/* Animated Code Frame */}
                <div
                  key={stage.step}
                  className="animate-card-pop mt-4 rounded-2xl border border-white/10 bg-[#191919] p-3.5 sm:p-5 font-mono-code text-[11px] sm:text-sm"
                >
                  <div className="mb-2.5 flex items-center justify-between gap-2 text-[10px] sm:text-[11px] text-[#C69EFF]">
                    <span className="truncate">// Stage {stage.step}: {stage.tag}</span>
                    <StageIcon className="h-4 w-4 shrink-0 text-[#FFF21A]" />
                  </div>
                  <div className="space-y-1.5">
                    {stage.codeLines.map((line, i) => (
                      <div
                        key={line}
                        style={{ animationDelay: `${i * 75}ms` }}
                        className="animate-card-pop flex items-start gap-2.5"
                      >
                        <span className="select-none text-white/30 w-4 shrink-0 text-right">{i + 1}</span>
                        <span className="text-[#F8F7FA] break-words whitespace-pre-wrap min-w-0">
                          {line}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Kinetic Status Bar */}
                <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                  <div className="rounded-xl border border-white/10 bg-[#1A1A1A] p-2.5 sm:p-3 min-w-0">
                    <p className="truncate text-[9px] sm:text-[10px] font-mono-code uppercase text-[#F8F7FA]/55">
                      {stage.metricLabel}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] sm:text-sm font-bold text-[#FFF21A]">
                      {stage.metricValue}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#1A1A1A] p-2.5 sm:p-3 min-w-0">
                    <p className="truncate text-[9px] sm:text-[10px] font-mono-code uppercase text-[#F8F7FA]/55">
                      Scroll Scrub
                    </p>
                    <p className="mt-0.5 text-[11px] sm:text-sm font-bold text-[#C69EFF] tabular-nums">
                      {Math.round(progress * 100)}%
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#A66BFF]/35 bg-[#A66BFF]/10 p-2.5 sm:p-3 min-w-0">
                    <p className="truncate text-[9px] sm:text-[10px] font-mono-code uppercase text-[#C69EFF]">
                      Next
                    </p>
                    <a
                      href="#about"
                      className="mt-0.5 block truncate text-[11px] sm:text-sm font-bold text-[#F8F7FA] hover:text-[#FFF21A]"
                    >
                      About ↓
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
