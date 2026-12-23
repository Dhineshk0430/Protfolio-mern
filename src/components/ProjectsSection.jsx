import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Globe,
  Layers,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { FEATURED_PROJECT, OTHER_PROJECTS } from '../data/portfolioData';

export default function ProjectsSection() {
  const [activePreviewIdx, setActivePreviewIdx] = useState(0);
  const currentPreview = FEATURED_PROJECT.previewImages[activePreviewIdx];

  return (
    <section
      id="projects"
      className="bg-[#F8F7FA] text-[#171717] py-20 sm:py-24 border-t border-[#171717]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-3.5 py-1 text-xs font-mono-code font-semibold uppercase tracking-widest text-[#FFF21A]">
            <Layers className="h-3.5 w-3.5" />
            Selected Works
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#171717] sm:text-5xl">
            Featured &amp;{' '}
            <span className="bg-gradient-to-r from-[#A66BFF] to-[#6D28D9] bg-clip-text text-transparent">
              Full-Stack Projects
            </span>
          </h2>
          <p className="mt-3 text-base text-[#171717]/75 sm:text-lg">
            Production full-stack builds and real front-end projects engineered across React, Node.js, Express, Tailwind CSS, and SQL.
          </p>
        </div>

        {/* FEATURED PROJECT: TRIPNEST SPLIT-SCREEN CARD */}
        <article className="mt-12 overflow-hidden rounded-[2rem] border-2 border-[#A66BFF]/50 bg-[#171717] text-[#F8F7FA] shadow-[0_28px_80px_rgba(23,23,23,0.28)]">
          <div className="grid lg:grid-cols-12">
            {/* Left Large Preview with Lavender + Yellow Gradient Backdrop */}
            <div className="relative lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#A66BFF] via-[#6D28D9] to-[#171717]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-[#FFF21A]/35 blur-[80px]"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5 rounded-full bg-[#171717]/85 px-3.5 py-1.5 backdrop-blur-md border border-[#FFF21A]/40">
                  <img
                    src={FEATURED_PROJECT.logo}
                    alt="TripNest logo"
                    className="h-6 w-6 rounded-full object-contain bg-white p-0.5"
                  />
                  <span className="text-xs font-mono-code font-bold uppercase tracking-wider text-[#FFF21A]">
                    Featured Flagship
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF21A] px-3 py-1 text-xs font-extrabold text-[#171717]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Live on Vercel
                </span>
              </div>

              {/* Interactive Mockup / Screenshot Stage */}
              <div className="relative my-6 overflow-hidden rounded-2xl border border-white/20 bg-[#141414] shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#1E1E1E] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFF21A]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#A66BFF]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  </div>
                  <span className="font-mono-code text-[11px] text-[#F8F7FA]/75 truncate max-w-[220px]">
                    trip-nest-project.vercel.app
                  </span>
                  <Globe className="h-3.5 w-3.5 text-[#FFF21A]" />
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={currentPreview.src}
                    alt={currentPreview.label}
                    className="h-full w-full object-cover transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF21A] px-2.5 py-0.5 text-[11px] font-bold text-[#171717]">
                        <MapPin className="h-3 w-3" />
                        38 Tamil Nadu Districts
                      </span>
                      <p className="mt-1.5 font-display text-lg font-bold text-[#F8F7FA]">
                        {currentPreview.label}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#171717]/90 border border-[#A66BFF]/50 px-3 py-1.5 text-[11px] font-mono-code text-[#C69EFF] backdrop-blur-md">
                      Customer • Partner • Admin
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview Switcher Thumbnails */}
              <div className="relative grid grid-cols-4 gap-2">
                {FEATURED_PROJECT.previewImages.map((img, idx) => (
                  <button
                    key={img.label}
                    type="button"
                    onClick={() => setActivePreviewIdx(idx)}
                    className={`overflow-hidden rounded-xl border-2 transition cursor-pointer ${
                      activePreviewIdx === idx
                        ? 'border-[#FFF21A] scale-[1.03]'
                        : 'border-white/20 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.label}
                      className="h-12 w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Project Details */}
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono-code uppercase tracking-widest text-[#A66BFF]">
                  Full-Stack Marketplace &amp; AI Intelligence
                </p>
                <h3 className="mt-2 font-display text-3xl font-extrabold text-[#F8F7FA] sm:text-4xl">
                  {FEATURED_PROJECT.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#FFF21A]">
                  {FEATURED_PROJECT.subtitle}
                </p>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F8F7FA]/80">
                  {FEATURED_PROJECT.description}
                </p>

                {/* Key Features */}
                <h4 className="mt-6 text-xs font-mono-code font-bold uppercase tracking-widest text-[#C69EFF]">
                  Key Engineering Features
                </h4>
                <ul className="mt-3 space-y-2">
                  {FEATURED_PROJECT.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F8F7FA]/80">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFF21A]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <h4 className="mt-6 text-xs font-mono-code font-bold uppercase tracking-widest text-[#C69EFF]">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {FEATURED_PROJECT.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#A66BFF]/35 bg-[#242424] px-2.5 py-1 text-xs font-mono-code text-[#F8F7FA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-6 border-t border-white/10">
                <a
                  href={FEATURED_PROJECT.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFF21A] px-6 py-3.5 text-sm font-extrabold text-[#171717] shadow-[0_0_25px_rgba(255,242,26,0.35)] transition hover:bg-[#A66BFF] hover:text-[#F8F7FA]"
                >
                  Live Vercel Demo
                  <ExternalLink className="h-4 w-4" />
                </a>

                <a
                  href={FEATURED_PROJECT.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#A66BFF]/60 bg-white/5 px-6 py-3.5 text-sm font-bold text-[#F8F7FA] transition hover:border-[#FFF21A] hover:text-[#FFF21A]"
                >
                  <Github className="h-4 w-4" />
                  GitHub Repository
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* OTHER PROJECTS GRID */}
        <div className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
              Other Projects &amp; Mini Builds
            </h3>
            <span className="rounded-full border border-[#A66BFF]/40 bg-white px-4 py-1.5 text-xs font-bold text-[#5E28B8]">
              {OTHER_PROJECTS.length} Projects Preserved
            </span>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {OTHER_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#171717] text-[#F8F7FA] shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-[#A66BFF] hover:shadow-[0_18px_40px_rgba(166,107,255,0.22)]"
              >
                <div>
                  {/* Project Image */}
                  <div className="relative h-48 w-full overflow-hidden bg-[#242424]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 rounded-full bg-[#FFF21A] px-3 py-1 text-[11px] font-extrabold text-[#171717] shadow">
                      {project.badge}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <h4 className="font-display text-xl font-bold text-[#F8F7FA] group-hover:text-[#FFF21A] transition-colors">
                      {project.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F8F7FA]/75">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {project.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-[#F8F7FA]/75">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A66BFF]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-[#A66BFF]/30 bg-[#222222] px-2 py-0.5 text-[11px] font-mono-code text-[#C69EFF]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Links */}
                <div className="flex flex-wrap items-center gap-2.5 px-6 pb-6 pt-3 border-t border-white/10">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#FFF21A] px-4 py-2.5 text-xs font-extrabold text-[#171717] transition hover:bg-[#A66BFF] hover:text-[#F8F7FA]"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#A66BFF]/45 bg-white/5 px-4 py-2.5 text-xs font-semibold text-[#F8F7FA] transition hover:border-[#FFF21A] hover:text-[#FFF21A]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
