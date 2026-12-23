import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#171717] text-[#F8F7FA] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-extrabold">
            {PROFILE.name} <span className="text-[#FFF21A]">•</span>{' '}
            <span className="text-sm font-semibold text-[#A66BFF]">{PROFILE.role}</span>
          </p>
          <p className="mt-1 text-xs text-[#F8F7FA]/60">
            © {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#FFF21A] transition hover:border-[#FFF21A] hover:bg-[#FFF21A] hover:text-[#171717]"
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#A66BFF] transition hover:border-[#A66BFF] hover:bg-[#A66BFF] hover:text-[#171717]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#F8F7FA] transition hover:border-[#FFF21A] hover:text-[#FFF21A]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#F8F7FA] transition hover:border-[#A66BFF] hover:text-[#A66BFF]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
