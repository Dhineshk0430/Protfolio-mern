import { useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Layers,
  Server,
  Sparkles,
  User,
  Wrench,
} from 'lucide-react';
import Reveal from './Reveal';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PERSONAL_DETAILS,
  PROFILE,
  SKILLS,
} from '../data/portfolioData';

const SKILL_FILTERS = ['All', 'Frontend', 'Database', 'Tools'];

function getCategoryIcon(category) {
  switch (category) {
    case 'Frontend':
      return Code2;
    case 'Backend':
      return Server;
    case 'Database':
      return Database;
    default:
      return Wrench;
  }
}

export default function AboutSkills() {
  const [selectedSkillCategory, setSelectedSkillCategory] = useState('All');

  const filteredSkills =
    selectedSkillCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedSkillCategory);

  return (
    <>
      {/* ABOUT SECTION */}
      <section id="about" className="bg-[#F8F7FA] text-[#171717] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-3.5 py-1 text-xs font-mono-code font-semibold uppercase tracking-widest text-[#FFF21A]">
                <User className="h-3.5 w-3.5" />
                About Me
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#171717] sm:text-5xl">
                From Literature to{' '}
                <span className="bg-gradient-to-r from-[#A66BFF] to-[#6D28D9] bg-clip-text text-transparent">
                  Full-Stack Engineering
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#171717]/75 sm:text-lg">
                {PROFILE.careerObjective}
              </p>
            </div>
          </Reveal>

          {/* Bento Grid: Bio + Personal Details + Experience + Education */}
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <Reveal direction="left" delay={80} className="lg:col-span-7">
              <div className="h-full rounded-3xl border border-[#171717]/10 bg-white p-6 sm:p-8 shadow-sm transition-shadow duration-300 hover:shadow-xl">
                <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-[#6D28D9]">
                  <Sparkles className="h-4 w-4 text-[#A66BFF]" />
                  Journey &amp; Career Objective
                </div>
                <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-[#171717]/80">
                  {PROFILE.storyParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {/* Experience */}
                <div className="mt-7 rounded-2xl border border-[#A66BFF]/30 bg-[#171717] p-5 text-[#F8F7FA] transition-transform duration-300 hover:-translate-y-0.5">
                  <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#FFF21A]">
                    <Briefcase className="h-4 w-4" />
                    Work Experience
                  </div>
                  {EXPERIENCE.map((exp) => (
                    <div key={exp.role} className="mt-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-lg font-bold text-[#F8F7FA]">{exp.role}</h3>
                        <span className="rounded-full bg-[#A66BFF]/20 px-3 py-0.5 text-xs font-semibold text-[#C69EFF]">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-[#FFF21A]/90">{exp.company}</p>
                      <p className="mt-2 text-sm text-[#F8F7FA]/75 leading-relaxed">{exp.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={140} className="lg:col-span-5 flex flex-col gap-6">
              {/* Personal Details */}
              <div className="rounded-3xl border border-[#A66BFF]/35 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#171717]">
                  <User className="h-5 w-5 text-[#A66BFF]" />
                  Personal Details
                </h3>
                <dl className="mt-4 divide-y divide-[#171717]/10 text-sm">
                  {PERSONAL_DETAILS.map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:justify-between sm:gap-4"
                    >
                      <dt className="font-semibold text-[#171717]/60">{item.label}</dt>
                      <dd className="font-semibold text-[#171717] sm:text-right">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Education */}
              <div className="rounded-3xl border border-[#171717]/10 bg-white p-6 shadow-sm flex-1 transition-shadow duration-300 hover:shadow-xl">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#171717]">
                  <GraduationCap className="h-5 w-5 text-[#A66BFF]" />
                  Education
                </h3>
                <div className="mt-4 space-y-4">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-2xl border border-[#171717]/10 bg-[#F8F7FA] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A66BFF] hover:shadow-md"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-bold text-sm text-[#171717]">{edu.degree}</h4>
                        <span className="rounded-full bg-[#FFF21A] px-2.5 py-0.5 text-[11px] font-bold text-[#171717]">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#171717]/75">{edu.institution}</p>
                      <p className="mt-1 text-xs text-[#6D28D9] font-semibold">
                        {edu.board} • {edu.highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Certifications & Achievements */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Reveal direction="up" delay={100}>
              <div className="h-full rounded-3xl bg-[#171717] p-6 sm:p-7 text-[#F8F7FA] border border-[#A66BFF]/35 shadow-lg">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2.5 font-display text-xl font-bold">
                    <FileCheck2 className="h-5 w-5 text-[#FFF21A]" />
                    Certifications
                  </h3>
                  <span className="rounded-full bg-[#A66BFF]/20 px-3 py-1 text-xs font-semibold text-[#C69EFF]">
                    Verified
                  </span>
                </div>
                <div className="mt-5 space-y-3.5">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="rounded-2xl border border-white/10 bg-[#212121] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A66BFF]"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h4 className="font-bold text-sm sm:text-base text-[#F8F7FA]">{cert.title}</h4>
                          <p className="mt-0.5 text-xs text-[#F8F7FA]/70">{cert.issuer}</p>
                        </div>
                        <span className="rounded-lg bg-[#FFF21A]/15 px-2.5 py-1 text-[11px] font-mono-code font-semibold text-[#FFF21A]">
                          {cert.date}
                        </span>
                      </div>
                      {(cert.verifyUrl || cert.pdfUrl) && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {cert.verifyUrl && (
                            <a
                              href={cert.verifyUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="btn-shimmer inline-flex items-center gap-1.5 rounded-full bg-[#FFF21A] px-3 py-1 text-xs font-bold text-[#171717] transition hover:bg-[#A66BFF] hover:text-[#F8F7FA]"
                            >
                              Verify IBM Credential <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          {cert.pdfUrl && (
                            <a
                              href={cert.pdfUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#A66BFF]/50 px-3 py-1 text-xs font-semibold text-[#C69EFF] transition hover:bg-[#A66BFF]/20"
                            >
                              View Certificate PDF <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="up" delay={180}>
              <div className="h-full rounded-3xl bg-[#171717] p-6 sm:p-7 text-[#F8F7FA] border border-[#FFF21A]/35 shadow-lg">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2.5 font-display text-xl font-bold">
                    <Award className="h-5 w-5 text-[#FFF21A]" />
                    Achievements &amp; Highlights
                  </h3>
                  <BookOpen className="h-5 w-5 text-[#A66BFF]" />
                </div>
                <div className="mt-5 space-y-3.5">
                  {ACHIEVEMENTS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/10 bg-[#212121] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFF21A]/70"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-bold text-sm sm:text-base text-[#FFF21A]">{item.title}</h4>
                        <span className="rounded-full border border-[#A66BFF]/40 bg-[#A66BFF]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#C69EFF]">
                          {item.badge}
                        </span>
                      </div>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#F8F7FA]/80">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="relative bg-[#171717] text-[#F8F7FA] py-20 sm:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="animate-orb pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-[#A66BFF]/15 blur-[120px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#A66BFF]/40 bg-[#A66BFF]/15 px-3.5 py-1 text-xs font-mono-code font-semibold uppercase tracking-widest text-[#C69EFF]">
                  <Layers className="h-3.5 w-3.5 text-[#FFF21A]" />
                  Technical Arsenal
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                  Interactive{' '}
                  <span className="text-[#FFF21A]">Skills</span> &amp; Stack
                </h2>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
                {SKILL_FILTERS.map((cat) => {
                  const active = selectedSkillCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedSkillCategory(cat)}
                      className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                        active
                          ? 'bg-[#FFF21A] text-[#171717] shadow-[0_0_20px_rgba(255,242,26,0.35)] scale-105'
                          : 'border border-[#A66BFF]/35 bg-[#212121] text-[#F8F7FA]/80 hover:border-[#A66BFF] hover:text-[#FFF21A]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Animated Staggered Skill Cards Grid */}
          <div
            key={selectedSkillCategory}
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filteredSkills.map((skill, idx) => {
              const Icon = getCategoryIcon(skill.category);
              return (
                <div
                  key={skill.name}
                  style={{ animationDelay: `${idx * 55}ms` }}
                  className="animate-card-pop group relative rounded-2xl border border-[#A66BFF]/30 bg-[#1E1E1E] p-5 transition-all duration-300 hover:-translate-y-2 hover:border-[#FFF21A] hover:shadow-[0_16px_36px_rgba(166,107,255,0.22)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF21A]/15 text-[#FFF21A] ring-1 ring-[#FFF21A]/30 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-[#FFF21A] group-hover:text-[#171717]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-[#A66BFF]/35 bg-[#A66BFF]/10 px-2.5 py-0.5 text-[11px] font-mono-code text-[#C69EFF]">
                      {skill.category}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#F8F7FA] group-hover:text-[#FFF21A] transition-colors">
                    {skill.name}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#F8F7FA]/70 leading-relaxed">
                    {skill.level}
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-[#A66BFF]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#FFF21A] transition-transform duration-300 group-hover:scale-110" />
                    Applied in live projects &amp; tasks
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
