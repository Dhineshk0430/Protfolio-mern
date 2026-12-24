import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import Reveal from './Reveal';
import { PROFILE } from '../data/portfolioData';

export default function ResumeContact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [visitorName, setVisitorName] = useState('');
  const [visitorMessage, setVisitorMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const composedText = encodeURIComponent(
    `Hi Dhinesh, ${visitorName ? `I'm ${visitorName}. ` : ''}${
      visitorMessage || 'I explored your portfolio and would love to discuss an opportunity.'
    }`
  );

  return (
    <>
      {/* RESUME SECTION */}
      <section id="resume" className="bg-[#171717] text-[#F8F7FA] py-20 sm:py-24 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-[#A66BFF]/45 bg-gradient-to-br from-[#202020] via-[#171717] to-[#24163D] p-7 sm:p-12 shadow-2xl">
              <div
                aria-hidden="true"
                className="animate-orb pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#FFF21A]/20 blur-[100px]"
              />

              <div className="relative grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF21A]/15 px-3.5 py-1 text-xs font-mono-code font-semibold uppercase tracking-widest text-[#FFF21A]">
                    <FileText className="h-3.5 w-3.5" />
                    Curriculum Vitae
                  </span>
                  <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                    Ready for{' '}
                    <span className="text-[#FFF21A]">Full Stack</span> &amp;{' '}
                    <span className="text-[#A66BFF]">Frontend</span> Roles
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#F8F7FA]/80">
                    Download my latest resume PDF covering my education (B.A. English Literature, Thiruvallur University 2026), technical stack (React, JavaScript ES6+, HTML5, CSS3, SQL), NTEX Transportation warehouse experience, SLA Institute &amp; IBM Skills Network certifications, and published writing.
                  </p>

                  <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                    <a
                      href={PROFILE.resumeUrl}
                      download="Dhinesh_Kumar_R_Resume.pdf"
                      className="btn-shimmer inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FFF21A] px-6 py-3.5 text-sm font-bold text-[#171717] shadow-[0_0_25px_rgba(255,242,26,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A66BFF] hover:text-[#F8F7FA]"
                    >
                      <Download className="h-4 w-4" />
                      Download Resume PDF
                    </a>
                    <a
                      href={PROFILE.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#A66BFF]/60 bg-white/5 px-6 py-3.5 text-sm font-semibold text-[#F8F7FA] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFF21A] hover:text-[#FFF21A]"
                    >
                      Preview Resume PDF
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-2xl border border-[#A66BFF]/35 bg-[#141414]/90 p-6 space-y-3 transition-transform duration-300 hover:-translate-y-1">
                  <p className="text-xs font-mono-code uppercase tracking-wider text-[#C69EFF]">
                    Resume Snapshot
                  </p>
                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between border-b border-white/10 pb-2">
                      <span className="text-[#F8F7FA]/60">Candidate</span>
                      <span className="font-bold text-[#F8F7FA]">{PROFILE.shortName}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-2">
                      <span className="text-[#F8F7FA]/60">Degree</span>
                      <span className="font-semibold text-[#FFF21A]">B.A. English (2026)</span>
                    </div>
                    <div className="flex justify-between border-b border-white/10 pb-2">
                      <span className="text-[#F8F7FA]/60">Training</span>
                      <span className="font-semibold text-[#F8F7FA]">SLA Full-Stack</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#F8F7FA]/60">Location</span>
                      <span className="font-semibold text-[#F8F7FA]">Tiruvannamalai, TN</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="bg-[#F8F7FA] text-[#171717] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Direct Channels */}
            <Reveal direction="left" className="lg:col-span-6">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-3.5 py-1 text-xs font-mono-code font-semibold uppercase tracking-widest text-[#FFF21A]">
                  <MessageCircle className="h-3.5 w-3.5" />
                  Get In Touch
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#171717] sm:text-5xl">
                  Let&apos;s Build Something{' '}
                  <span className="bg-gradient-to-r from-[#A66BFF] to-[#6D28D9] bg-clip-text text-transparent">
                    Meaningful
                  </span>
                </h2>
                <p className="mt-3 text-base text-[#171717]/75">
                  Reach out directly via WhatsApp, Email, GitHub, or LinkedIn for full-stack roles, frontend internships, or freelance collaborations.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {/* WhatsApp */}
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-2xl border border-[#171717]/15 bg-[#171717] p-5 text-[#F8F7FA] shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FFF21A] hover:shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF21A] text-[#171717] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                        <Phone className="h-5 w-5" />
                      </span>
                      <ExternalLink className="h-4 w-4 text-[#A66BFF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFF21A]" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold">WhatsApp Direct Chat</h3>
                    <p className="mt-1 text-xs font-mono-code text-[#FFF21A]">{PROFILE.phone}</p>
                  </a>

                  {/* Email */}
                  <div className="group rounded-2xl border border-[#A66BFF]/40 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A66BFF]/15 text-[#6D28D9] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                        <Mail className="h-5 w-5" />
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 rounded-full bg-[#F8F7FA] px-2.5 py-1 text-[11px] font-bold text-[#171717] border border-[#171717]/10 transition hover:bg-[#FFF21A] cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3 w-3 animate-card-pop" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#171717]">Email</h3>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-1 block truncate text-xs font-mono-code font-semibold text-[#6D28D9] hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                  </div>

                  {/* GitHub */}
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-2xl border border-[#171717]/15 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#A66BFF] hover:shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#171717] text-[#FFF21A] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                        <Github className="h-5 w-5" />
                      </span>
                      <ExternalLink className="h-4 w-4 text-[#171717]/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A66BFF]" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#171717]">GitHub</h3>
                    <p className="mt-1 text-xs font-mono-code text-[#171717]/70">@Dhineshk0430</p>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-2xl border border-[#171717]/15 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#A66BFF] hover:shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A66BFF] text-[#171717] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                        <Linkedin className="h-5 w-5" />
                      </span>
                      <ExternalLink className="h-4 w-4 text-[#171717]/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A66BFF]" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#171717]">LinkedIn</h3>
                    <p className="mt-1 text-xs font-mono-code text-[#171717]/70">dhinesh-kumar-9815b12b0</p>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Quick Message Launcher */}
            <Reveal direction="right" delay={120} className="lg:col-span-6">
              <div className="rounded-3xl border border-[#A66BFF]/35 bg-[#171717] p-7 sm:p-9 text-[#F8F7FA] shadow-xl">
                <h3 className="font-display text-2xl font-bold text-[#F8F7FA]">
                  Quick <span className="text-[#FFF21A]">Message</span>
                </h3>
                <p className="mt-2 text-sm text-[#F8F7FA]/70">
                  Compose a note below and launch it directly in WhatsApp or your Email client.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="visitor-name" className="block text-xs font-mono-code uppercase text-[#C69EFF]">
                      Your Name
                    </label>
                    <input
                      id="visitor-name"
                      type="text"
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      placeholder="Enter your name or company"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#222222] px-4 py-3 text-sm text-[#F8F7FA] placeholder-[#F8F7FA]/40 transition focus:border-[#FFF21A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="visitor-message" className="block text-xs font-mono-code uppercase text-[#C69EFF]">
                      Message
                    </label>
                    <textarea
                      id="visitor-message"
                      rows={4}
                      value={visitorMessage}
                      onChange={(e) => setVisitorMessage(e.target.value)}
                      placeholder="Hi Dhinesh, we'd love to connect about a Full Stack / Frontend Developer opportunity..."
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#222222] px-4 py-3 text-sm text-[#F8F7FA] placeholder-[#F8F7FA]/40 transition focus:border-[#FFF21A] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={`https://wa.me/${PROFILE.whatsappNumber}?text=${composedText}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-shimmer inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FFF21A] px-5 py-3 text-sm font-bold text-[#171717] transition hover:bg-[#A66BFF] hover:text-[#F8F7FA]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        `Portfolio Inquiry${visitorName ? ` from ${visitorName}` : ''}`
                      )}&body=${composedText}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#A66BFF]/60 bg-white/5 px-5 py-3 text-sm font-semibold text-[#F8F7FA] transition hover:border-[#FFF21A] hover:text-[#FFF21A]"
                    >
                      <Send className="h-4 w-4" />
                      Send via Email
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
