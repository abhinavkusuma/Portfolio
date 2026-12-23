import { useState, type ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Braces,
  Briefcase,
  Bug,
  Calendar,
  CalendarCheck,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Coffee,
  Copy,
  Flame,
  FolderGit2,
  GitBranch,
  Globe,
  Layers,
  MapPin,
  Monitor,
  Package,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
  Wrench,
} from 'lucide-react';
import {
  EXPERIENCES,
  KEY_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  STUDIO_MARQUEE_ITEMS,
  type ProjectItem,
} from '../data/portfolio';
import { ContactSection } from './ContactSection';
import { SafeImage } from './SafeImage';

interface VersionViewProps {
  onSelectProject: (project: ProjectItem) => void;
}

function getCategoryIcon(title: string): ReactNode {
  switch (title) {
    case 'Automation Testing':
      return <Bot className="h-5 w-5 text-rose-400 shrink-0" aria-hidden="true" />;
    case 'API Testing':
      return <Globe className="h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />;
    case 'Manual Testing & STLC':
      return (
        <ClipboardCheck className="h-5 w-5 text-sky-400 shrink-0" aria-hidden="true" />
      );
    case 'Platforms, Tools & Defect Tracking':
      return <Wrench className="h-5 w-5 text-amber-400 shrink-0" aria-hidden="true" />;
    case 'Languages & Data':
      return <Code2 className="h-5 w-5 text-indigo-400 shrink-0" aria-hidden="true" />;
    case 'AI Tools & Agile Delivery':
      return <Sparkles className="h-5 w-5 text-teal-400 shrink-0" aria-hidden="true" />;
    default:
      return <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />;
  }
}

function getSkillBadge(item: string): ReactNode {
  if (item === 'Playwright (JavaScript)' || item === 'JavaScript') {
    return (
      <span
        className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-amber-400 text-[9px] font-bold leading-none text-[#111827] shrink-0"
        aria-hidden="true"
      >
        JS
      </span>
    );
  }
  switch (item) {
    case 'Selenium WebDriver (Java)':
      return <Flame className="h-4 w-4 text-orange-400 shrink-0" aria-hidden="true" />;
    case 'TestNG':
      return <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />;
    case 'Page Object Model':
      return <Layers className="h-4 w-4 text-indigo-400 shrink-0" aria-hidden="true" />;
    case 'Swagger':
      return <Braces className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />;
    case 'Request / Response Validation':
    case 'Status Code Verification':
      return <Globe className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />;
    case 'STLC & Test Case Design':
      return <ClipboardCheck className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />;
    case 'Functional & Regression':
    case 'Smoke & Sanity':
      return <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />;
    case 'Exploratory & Integration':
      return <Search className="h-4 w-4 text-indigo-400 shrink-0" aria-hidden="true" />;
    case 'UAT & Compatibility':
      return <ShieldCheck className="h-4 w-4 text-teal-400 shrink-0" aria-hidden="true" />;
    case 'Web Applications':
      return <Monitor className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />;
    case 'JIRA':
      return <Bug className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />;
    case 'Maven':
      return <Package className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />;
    case 'VS Code':
      return <Terminal className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />;
    case 'Git':
      return <GitBranch className="h-4 w-4 text-orange-400 shrink-0" aria-hidden="true" />;
    case 'GitHub':
      return <FolderGit2 className="h-4 w-4 text-slate-300 shrink-0" aria-hidden="true" />;
    case 'Core Java':
      return <Coffee className="h-4 w-4 text-orange-400 shrink-0" aria-hidden="true" />;
    case 'Claude':
      return <Sparkles className="h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />;
    case 'Agile / Scrum':
      return <Users className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />;
    case 'Sprint Ceremonies':
      return <CalendarCheck className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />;
    default:
      return <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />;
  }
}

export function StudioVersion({ onSelectProject }: VersionViewProps) {
  const [copied, setCopied] = useState(false);
  const [projectFilter, setProjectFilter] = useState<
    'all' | 'automation' | 'enterprise' | 'ecommerce'
  >('all');

  const projectFilters: {
    id: 'all' | 'automation' | 'enterprise' | 'ecommerce';
    label: string;
    count: number;
  }[] = [
    { id: 'all', label: 'All', count: PROJECTS.length },
    {
      id: 'automation',
      label: 'Automation',
      count: PROJECTS.filter((p) =>
        p.testingTypes.some((t) => /automation/i.test(t))
      ).length,
    },
    {
      id: 'enterprise',
      label: 'Enterprise',
      count: PROJECTS.filter((p) => /enterprise/i.test(p.domain)).length,
    },
    {
      id: 'ecommerce',
      label: 'E-Commerce',
      count: PROJECTS.filter((p) => /e-commerce/i.test(p.domain)).length,
    },
  ];

  const visibleProjects = PROJECTS.filter((project) => {
    if (projectFilter === 'all') return true;
    if (projectFilter === 'automation') {
      return project.testingTypes.some((t) => /automation/i.test(t));
    }
    if (projectFilter === 'enterprise') {
      return /enterprise/i.test(project.domain);
    }
    if (projectFilter === 'ecommerce') {
      return /e-commerce/i.test(project.domain);
    }
    return true;
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#060C12] text-slate-100 font-studio-body tracking-[0.01em]">
      {/* Reference-Matched Hero Section (no portrait photo) */}
      <section id="top" className="hero-grid-bg border-b border-slate-800/80">
        <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-between px-6 pt-10 pb-8 md:px-10 md:pt-12 md:pb-8">
          <div className="my-auto space-y-6 py-2">
            {/* Status & Location Eyebrow */}
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
              <span
                className="h-2 w-2 rounded-full bg-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <span className="tracking-[0.12em] uppercase">
                Open to QA Roles
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-100/90">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
            </div>

            {/* Greeting, Name & Gradient Role Headline (No Profile Picture) */}
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-medium tracking-[0.2em] text-slate-400 uppercase">
                Hello, I&apos;m
              </p>
              <h1 className="font-studio-display text-[clamp(2.85rem,6vw,4.75rem)] font-bold leading-[1.03] tracking-tight text-white">
                {PROFILE.name}
              </h1>
              <p className="w-fit font-studio-display text-[clamp(1.35rem,2.7vw,2.15rem)] font-bold leading-snug tracking-tight bg-gradient-to-r from-[#2DD4BF] via-[#10B981] to-[#3B82F6] bg-clip-text text-transparent">
                {PROFILE.role}
              </p>
            </div>

            {/* Bio Copy */}
            <p className="max-w-[58rem] text-[15px] sm:text-[16px] leading-[1.68] text-slate-300">
              {PROFILE.bio}
            </p>

            {/* Primary CTA + Copy Email Action */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#work"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#34D399] to-[#3B82F6] px-7 py-3 text-sm sm:text-[15px] font-semibold text-[#051018] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060C12]"
              >
                <span>Explore {PROJECTS.length} Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-slate-700/90 bg-[#0C141F]/90 px-6 py-3 text-sm sm:text-[15px] font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-emerald-400/60 hover:bg-[#111C2A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060C12]"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-4 w-4 text-emerald-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="h-4 w-4 text-slate-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone Number */}
            <div className="pt-0.5">
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 text-sm sm:text-[15px] font-medium tabular-nums text-slate-200 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060C12] rounded-sm"
              >
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>
          </div>

          {/* Subtle bottom metric strip inside hero viewport */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-5 sm:grid-cols-3 sm:gap-8">
            {KEY_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-studio-display text-2xl sm:text-3xl font-bold tabular-nums text-white">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm font-medium tracking-[0.06em] uppercase text-slate-300">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subtle Marquee Ribbon Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-slate-800/80 bg-[#0B121C] py-4"
      >
        <div className="marquee-track items-center gap-8 text-sm font-medium text-slate-400">
          {[...STUDIO_MARQUEE_ITEMS, ...STUDIO_MARQUEE_ITEMS].map(
            (item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-8 whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="text-emerald-400">·</span>
              </span>
            )
          )}
        </div>
      </div>

      {/* Selected Projects Spreads */}
      <section
        id="work"
        className="scroll-mt-20 mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20"
      >
        <div className="mb-12 text-center">
          <h2 className="font-studio-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Featured{' '}
            <span className="bg-gradient-to-r from-[#2DD4BF] via-[#10B981] to-[#3B82F6] bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <div
            className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#34D399] to-[#3B82F6]"
            aria-hidden="true"
          />
          <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-400">
            Explore my QA testing projects, showcasing real-world experience in
            manual testing, automation frameworks, test execution, and software
            quality assurance across enterprise and e-commerce applications.
          </p>

          <div
            role="group"
            aria-label="Filter featured projects"
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
          >
            {projectFilters.map((filter) => {
              const active = projectFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setProjectFilter(filter.id)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060C12] ${
                    active
                      ? 'border border-transparent bg-gradient-to-r from-[#34D399] to-[#3B82F6] font-semibold text-[#051018]'
                      : 'border border-slate-700/80 bg-[#0F1824] font-medium text-slate-300 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  <span>{filter.label}</span>
                  <span
                    className={`tabular-nums ${
                      active ? 'text-[#051018]/80' : 'text-slate-400'
                    }`}
                  >
                    ({filter.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-12">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0B121C]"
            >
              <div className="grid lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Read case study for ${project.title}`}
                    className="group block h-full w-full overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <div className="aspect-[16/10] h-full w-full overflow-hidden">
                      <SafeImage
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        fallbackTitle={project.shortTitle}
                        dark
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>
                </div>

                <div className="flex flex-col justify-between gap-6 p-7 sm:p-9 lg:col-span-5">
                  <div className="space-y-4">
                    <p className="text-xs font-medium text-slate-400">
                      <span className="font-mono-data text-emerald-400">
                        {project.index}
                      </span>
                      <span className="mx-2" aria-hidden="true">
                        ·
                      </span>
                      <span>{project.domain}</span>
                      <span className="mx-2" aria-hidden="true">
                        ·
                      </span>
                      <span>{project.platform}</span>
                    </p>
                    <h3 className="font-studio-display text-2xl sm:text-3xl font-bold leading-tight text-white">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">
                      {project.summary}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-400">
                      <span className="font-semibold text-slate-200">
                        {project.proofNote.label}:{' '}
                      </span>
                      {project.proofNote.detail}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-400">
                      {project.tools.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-emerald-400 underline decoration-emerald-400/50 underline-offset-4 whitespace-nowrap transition-colors hover:text-emerald-300 cursor-pointer"
                    >
                      <span>Read full case study</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Professional Experience Timeline */}
      <section
        id="experience"
        className="scroll-mt-20 mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20"
      >
        {/* Centered Gradient Heading */}
        <div className="mb-12 text-center">
          <h2 className="font-studio-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Professional{' '}
            <span className="bg-gradient-to-r from-[#2DD4BF] via-[#10B981] to-[#3B82F6] bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <div
            className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#34D399] to-[#3B82F6]"
            aria-hidden="true"
          />
          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-slate-400">
            1.8 years delivering quality software through manual and automated
            testing across Agile delivery teams.
          </p>
        </div>

        {/* Vertical Timeline & Cards */}
        <div className="relative space-y-6 pl-7 sm:pl-10">
          {/* Vertical Timeline Rail */}
          <span
            className="absolute left-[7px] top-8 bottom-8 w-px bg-slate-800 sm:left-[9px]"
            aria-hidden="true"
          />

          {EXPERIENCES.map((exp) => {
            const isCurrent = /present/i.test(exp.period);
            return (
              <div key={exp.id} className="relative">
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-7 top-9 sm:-left-10 flex items-center justify-center rounded-full ${
                    isCurrent
                      ? 'h-[15px] w-[15px] sm:h-[19px] sm:w-[19px] bg-emerald-500/20 ring-1 ring-emerald-400/50'
                      : 'h-[15px] w-[15px] sm:h-[19px] sm:w-[19px] bg-slate-800 ring-1 ring-slate-600/60'
                  }`}
                >
                  <span
                    className={`h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full ${
                      isCurrent ? 'bg-emerald-400' : 'bg-slate-400'
                    }`}
                  />
                </span>

                <article className="rounded-2xl border border-slate-800/90 bg-[#0B121C] p-6 sm:p-8">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-studio-display text-xl sm:text-2xl font-bold text-white">
                          {exp.role}
                        </h3>
                        {isCurrent ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                              aria-hidden="true"
                            />
                            Current
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-full border border-slate-700/80 bg-slate-800/60 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                            {exp.duration} · Internship
                          </span>
                        )}
                      </div>

                      <div className="space-y-1 text-sm">
                        <p className="inline-flex items-center gap-1.5 font-medium text-sky-400">
                          <Briefcase
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{exp.company}</span>
                        </p>
                        <p className="text-slate-400">
                          Project: {exp.project}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-[#0F1824] px-3 py-1.5 font-mono-data text-xs text-slate-300 whitespace-nowrap">
                        <Calendar
                          className="h-3.5 w-3.5 text-emerald-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{exp.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-[#0F1824] px-3 py-1.5 text-xs text-slate-300 whitespace-nowrap">
                        <MapPin
                          className="h-3.5 w-3.5 text-sky-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{exp.location}</span>
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-300">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      {/* Technical Skills Section */}
      <section
        id="skills"
        className="scroll-mt-20 mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20"
      >
        <div className="mb-12 text-center">
          <h2 className="font-studio-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Technical{' '}
            <span className="bg-gradient-to-r from-[#2DD4BF] via-[#10B981] to-[#3B82F6] bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <div
            className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#34D399] to-[#3B82F6]"
            aria-hidden="true"
          />
          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-slate-400">
            I&apos;ve gained proficiency across manual, automated, and API
            testing. Here are the key tools and frameworks I use to deliver
            reliable software.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <article
              key={group.title}
              className="rounded-2xl border border-slate-800/90 bg-[#0B121C] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3">
                {getCategoryIcon(group.title)}
                <h3 className="font-studio-display text-lg sm:text-xl font-bold text-white">
                  {group.title}
                </h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700/70 bg-[#111926] px-3.5 py-2 text-sm font-medium text-slate-100"
                  >
                    {getSkillBadge(item)}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
