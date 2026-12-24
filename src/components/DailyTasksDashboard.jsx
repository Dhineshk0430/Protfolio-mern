import { useMemo, useState } from 'react';
import {
  ChevronRight,
  Code2,
  ExternalLink,
  Folder,
  FolderOpen,
  Github,
  Search,
  Server,
  Terminal,
} from 'lucide-react';
import Reveal from './Reveal';
import { TASK_TRACKS } from '../data/portfolioData';

export default function DailyTasksDashboard() {
  const [activeTrack, setActiveTrack] = useState('frontend');
  const [selectedSubjectId, setSelectedSubjectId] = useState(TASK_TRACKS.frontend[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  const allSubjects = useMemo(
    () => [...TASK_TRACKS.frontend, ...TASK_TRACKS.backend],
    []
  );

  const selectedSubject = useMemo(
    () => allSubjects.find((s) => s.id === selectedSubjectId) || TASK_TRACKS.frontend[0],
    [allSubjects, selectedSubjectId]
  );

  const handleSelectSubject = (trackKey, subjectId) => {
    setActiveTrack(trackKey);
    setSelectedSubjectId(subjectId);
    setSearchQuery('');
  };

  const filteredTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return selectedSubject.tasks;
    return selectedSubject.tasks.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.day.toLowerCase().includes(q) ||
        (t.note && t.note.toLowerCase().includes(q))
    );
  }, [selectedSubject, searchQuery]);

  const totalTasksCount = allSubjects.reduce((sum, s) => sum + s.tasks.length, 0);

  return (
    <section
      id="daily-tasks"
      className="relative bg-[#171717] text-[#F8F7FA] py-20 sm:py-24 border-t border-white/10"
    >
      <div
        aria-hidden="true"
        className="animate-orb pointer-events-none absolute -bottom-20 left-10 h-72 w-72 rounded-full bg-[#FFF21A]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FFF21A]/40 bg-[#FFF21A]/10 px-3.5 py-1 text-xs font-mono-code font-semibold uppercase tracking-widest text-[#FFF21A]">
                <Terminal className="h-3.5 w-3.5" />
                Interactive Folder Explorer
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Daily Tasks{' '}
                <span className="text-[#A66BFF]">Dashboard</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#F8F7FA]/75">
                Select any Frontend or Backend subject folder to inspect day-wise assignments. Click any task or Live Preview to open the deployed build directly.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-[#A66BFF]/35 bg-[#202020] px-4 py-2.5 text-right transition-transform duration-300 hover:scale-105">
                <p className="text-[11px] font-mono-code uppercase text-[#C69EFF]">Indexed Tasks</p>
                <p className="font-display text-2xl font-extrabold text-[#FFF21A]">{totalTasksCount}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#A66BFF]/40 bg-[#1B1B1B] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
            {/* Explorer Top Titlebar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#141414] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#FFF21A]" />
                <span className="h-3 w-3 rounded-full bg-[#A66BFF]" />
                <span className="h-3 w-3 rounded-full bg-white/30" />
                <span className="ml-3 font-mono-code text-xs text-[#F8F7FA]/70">
                  dhinesh-workspace / {activeTrack} /{' '}
                  <span className="text-[#FFF21A] font-semibold">{selectedSubject.name}</span>
                </span>
              </div>

              <a
                href={selectedSubject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#A66BFF]/45 bg-[#A66BFF]/10 px-3 py-1 text-xs font-semibold text-[#C69EFF] transition hover:bg-[#A66BFF] hover:text-[#171717]"
              >
                <Github className="h-3.5 w-3.5" />
                Open Subject Repo
              </a>
            </div>

            <div className="grid lg:grid-cols-12">
              {/* Left Sidebar: Frontend & Backend Folders */}
              <aside className="border-b border-white/10 bg-[#151515] p-5 lg:col-span-4 lg:border-b-0 lg:border-r">
                {/* Frontend Track */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-mono-code font-bold uppercase tracking-widest text-[#FFF21A]">
                      <Code2 className="h-4 w-4" />
                      Frontend
                    </span>
                    <span className="text-[11px] text-[#F8F7FA]/50">
                      {TASK_TRACKS.frontend.length} Folders
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1 lg:space-y-1.5">
                    {TASK_TRACKS.frontend.map((subject) => {
                      const isSelected = selectedSubject.id === subject.id;
                      return (
                        <button
                          key={subject.id}
                          type="button"
                          onClick={() => handleSelectSubject('frontend', subject.id)}
                          className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 sm:px-3.5 text-left transition-all duration-200 cursor-pointer ${
                            isSelected
                              ? 'border border-[#A66BFF] bg-[#A66BFF]/15 text-[#F8F7FA] shadow-[0_0_20px_rgba(166,107,255,0.2)]'
                              : 'border border-white/5 lg:border-transparent bg-[#1A1A1A] lg:bg-transparent text-[#F8F7FA]/80 hover:border-[#A66BFF]/35 hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                            {isSelected ? (
                              <FolderOpen className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#FFF21A] transition-transform duration-300 scale-110" />
                            ) : (
                              <Folder className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#FFF21A]/85 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:text-[#FFF21A]" />
                            )}
                            <div className="truncate">
                              <p className="text-xs sm:text-sm font-bold truncate">{subject.name}</p>
                              <p className="text-[10px] sm:text-[11px] font-mono-code text-[#F8F7FA]/55">
                                {subject.tasks.length} {subject.tasks.length === 1 ? 'task' : 'tasks'}
                              </p>
                            </div>
                          </div>
                          <ChevronRight
                            className={`hidden sm:block h-4 w-4 shrink-0 transition-transform duration-200 ${
                              isSelected ? 'text-[#FFF21A] translate-x-0.5' : 'text-white/30 group-hover:translate-x-0.5'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Backend Track */}
                <div className="mt-6 pt-5 border-t border-white/10">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-mono-code font-bold uppercase tracking-widest text-[#A66BFF]">
                      <Server className="h-4 w-4" />
                      Backend
                    </span>
                    <span className="text-[11px] text-[#F8F7FA]/50">
                      {TASK_TRACKS.backend.length} {TASK_TRACKS.backend.length === 1 ? 'Folder' : 'Folders'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:space-y-1.5">
                    {TASK_TRACKS.backend.map((subject) => {
                      const isSelected = selectedSubject.id === subject.id;
                      return (
                        <button
                          key={subject.id}
                          type="button"
                          onClick={() => handleSelectSubject('backend', subject.id)}
                          className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 sm:px-3.5 text-left transition-all duration-200 cursor-pointer ${
                            isSelected
                              ? 'border border-[#A66BFF] bg-[#A66BFF]/15 text-[#F8F7FA] shadow-[0_0_20px_rgba(166,107,255,0.2)]'
                              : 'border border-white/5 lg:border-transparent bg-[#1A1A1A] lg:bg-transparent text-[#F8F7FA]/80 hover:border-[#A66BFF]/35 hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                            {isSelected ? (
                              <FolderOpen className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#FFF21A] transition-transform duration-300 scale-110" />
                            ) : (
                              <Folder className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#FFF21A]/85 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:text-[#FFF21A]" />
                            )}
                            <div className="truncate">
                              <p className="text-xs sm:text-sm font-bold truncate">{subject.name}</p>
                              <p className="text-[10px] sm:text-[11px] font-mono-code text-[#F8F7FA]/55">
                                {subject.tasks.length} {subject.tasks.length === 1 ? 'task' : 'tasks'}
                              </p>
                            </div>
                          </div>
                          <ChevronRight
                            className={`hidden sm:block h-4 w-4 shrink-0 transition-transform duration-200 ${
                              isSelected ? 'text-[#FFF21A] translate-x-0.5' : 'text-white/30 group-hover:translate-x-0.5'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-3 rounded-xl border border-white/10 bg-[#1B1B1B] px-3 py-2 text-[11px] leading-relaxed text-[#F8F7FA]/60">
                    Active folders: <span className="text-[#FFF21A] font-semibold">JavaScript</span> &amp; <span className="text-[#FFF21A] font-semibold">React JS</span>. Upcoming backend modules will be added here as completed.
                  </p>
                </div>
              </aside>

              {/* Right Pane: Animated Day-wise Tasks Grid */}
              <div className="p-5 sm:p-7 lg:col-span-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-5">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-lg bg-[#FFF21A] px-2.5 py-1 text-xs font-mono-code font-extrabold text-[#171717]">
                        {selectedSubject.shortLabel}
                      </span>
                      <h3 className="font-display text-2xl font-bold text-[#F8F7FA]">
                        {selectedSubject.name}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#F8F7FA]/70">
                      {selectedSubject.description}
                    </p>
                  </div>

                  <div className="relative w-full sm:w-56 shrink-0">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A66BFF]" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter day or task..."
                      aria-label="Filter tasks in selected folder"
                      className="w-full rounded-xl border border-[#A66BFF]/35 bg-[#141414] py-2 pl-9 pr-3 text-xs text-[#F8F7FA] placeholder-[#F8F7FA]/45 transition focus:border-[#FFF21A] focus:outline-none"
                    />
                  </div>
                </div>

                {filteredTasks.length === 0 ? (
                  <div className="py-12 text-center text-sm text-[#F8F7FA]/60">
                    No tasks matched &ldquo;{searchQuery}&rdquo; in {selectedSubject.name}.
                  </div>
                ) : (
                  <div
                    key={`${selectedSubject.id}-${searchQuery}`}
                    className="mt-6 grid gap-4 sm:grid-cols-2"
                  >
                    {filteredTasks.map((task, idx) => (
                      <div
                        key={`${selectedSubject.id}-${task.day}-${task.name}`}
                        style={{ animationDelay: `${Math.min(idx, 10) * 45}ms` }}
                        className="animate-card-pop group flex flex-col justify-between rounded-2xl border border-[#A66BFF]/30 bg-[#141414] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FFF21A] hover:shadow-[0_14px_34px_rgba(166,107,255,0.22)]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF21A]/15 px-3 py-1 text-xs font-mono-code font-bold text-[#FFF21A]">
                              <Folder className="h-3.5 w-3.5 text-[#FFF21A] transition-transform duration-300 group-hover:-rotate-6" />
                              {task.day}
                            </span>
                            <span className="rounded-full border border-[#A66BFF]/35 bg-[#A66BFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#C69EFF]">
                              {selectedSubject.name}
                            </span>
                          </div>

                          <a
                            href={task.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-3.5 block font-display text-base font-bold text-[#F8F7FA] transition-colors group-hover:text-[#FFF21A]"
                          >
                            {task.name}
                          </a>

                          {task.note && (
                            <p className="mt-1.5 text-xs text-[#F8F7FA]/60">{task.note}</p>
                          )}
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-3 border-t border-white/10">
                          <a
                            href={task.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-shimmer inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#FFF21A] px-3.5 py-2 text-xs font-bold text-[#171717] transition hover:bg-[#A66BFF] hover:text-[#F8F7FA]"
                          >
                            Live Preview
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                          <a
                            href={task.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#A66BFF]/45 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#F8F7FA] transition hover:border-[#FFF21A] hover:text-[#FFF21A]"
                          >
                            <Github className="h-3.5 w-3.5" />
                            Source Code
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
