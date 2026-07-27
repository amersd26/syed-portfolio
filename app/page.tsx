'use client';

import { useEffect, useMemo, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronUp,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sparkles,
  Sun,
  X
} from 'lucide-react';
import { AnimatedCounter } from '@/components/animated-counter';
import { ContactForm } from '@/components/contact-form';
import { Container } from '@/components/container';
import { ProjectCard } from '@/components/project-card';
import { SectionHeading } from '@/components/section-heading';
import {
  certificates,
  education,
  experience,
  highlights,
  intro,
  navigation,
  personal,
  projects,
  services,
  skills,
  techStack,
  testimonials
} from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

const categories = ['All', 'Analytics', 'BI Dashboard', 'AI Case Study'] as const;

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [roleIndex, setRoleIndex] = useState(0);
  const [filter, setFilter] = useState<(typeof categories)[number]>('All');
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
      setScrollProgress(progress);
    };

    const onMove = (event: MouseEvent) => setMouse({ x: event.clientX, y: event.clientY });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMove);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personal.roles.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    const elements = gsap.utils.toArray<HTMLElement>('[data-reveal]');
    elements.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 42 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%'
          }
        }
      );
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const filteredProjects = useMemo(() => {
    return filter === 'All' ? projects : projects.filter((project) => project.category === filter);
  }, [filter]);

  const repeatedStack = [...techStack, ...techStack];

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 z-10 hidden lg:block">
        <div
          className="absolute h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl transition-transform duration-150"
          style={{ transform: `translate(${mouse.x - 80}px, ${mouse.y - 80}px)` }}
        />
      </div>

      {loading && (
        <div className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#050816]">
          <div className="h-24 w-24 rounded-full border border-cyan-400/30 bg-white/5 p-2 backdrop-blur-xl">
            <div className="flex h-full w-full animate-pulseGlow items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-blue-500/30 to-purple-500/30">
              <Sparkles className="h-10 w-10 text-cyan-300" />
            </div>
          </div>
          <p className="mt-6 text-sm uppercase tracking-[0.35em] text-slate-300">Loading portfolio</p>
        </div>
      )}

      <div className="fixed left-0 top-0 z-50 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500" style={{ width: `${scrollProgress}%` }} />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="particle left-[12%] top-36 h-40 w-40" />
        <div className="particle right-[10%] top-[28rem] h-56 w-56" />
        <div className="particle bottom-40 left-1/3 h-48 w-48" />
        <div className="absolute left-[-4rem] top-24 h-72 w-72 rounded-full bg-blue-500/15 blur-[120px]" />
        <div className="absolute right-[-3rem] top-[32rem] h-80 w-80 rounded-full bg-purple-500/15 blur-[140px]" />
        <div className="absolute left-1/3 top-[68rem] h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />
      </div>

      <header className="sticky top-4 z-40 px-4">
        <Container>
          <div className="glass flex items-center justify-between rounded-full px-4 py-3 shadow-glass">
            <a href="#home" className="font-display text-lg font-semibold tracking-wide">
              Syed<span className="text-cyan-300">.</span>Amer
            </a>
            <nav className="hidden items-center gap-6 lg:flex">
              {navigation.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-slate-300 transition hover:text-white">
                  {item}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <button aria-label="Toggle theme" onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))} className="glass rounded-full p-2">
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <button aria-label="Toggle menu" onClick={() => setMenuOpen((prev) => !prev)} className="glass rounded-full p-2 lg:hidden">
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
          {menuOpen && (
            <div className="glass mt-3 rounded-3xl p-4 lg:hidden">
              <div className="flex flex-col gap-3">
                {navigation.map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-slate-300" onClick={() => setMenuOpen(false)}>
                    {item}
                  </a>
                ))}
              </div>
            </div>
          )}
        </Container>
      </header>

      <section id="home" className="relative pt-12">
        <Container className="grid min-h-[92vh] items-center gap-10 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
          <div data-reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
              <Sparkles className="h-4 w-4" /> Data, dashboards, and business intelligence
            </div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Hyderabad, India</p>
            <h1 className="mt-5 font-display text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
              <span className="text-gradient">Syed Amer</span>
            </h1>
            <div className="mt-6 h-9 text-xl font-medium text-cyan-300 sm:text-2xl">
              {personal.roles[roleIndex]}
            </div>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Data Analyst with hands-on experience in Excel, SQL, Python, and Power BI, focused on transforming raw data into actionable business insights through reporting, analytics, automation, and stakeholder-friendly dashboards.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 px-6 py-3 font-semibold text-slate-950 transition hover:scale-[1.02]">
                Explore Projects <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href={personal.resume} target="_blank" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition hover:border-cyan-400">
                Download Resume <Download className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-300">
              <a href={`mailto:${personal.email}`} className="inline-flex items-center gap-2"><Mail className="h-4 w-4 text-cyan-300" /> {personal.email}</a>
              <a href={personal.linkedin} target="_blank" className="inline-flex items-center gap-2"><Linkedin className="h-4 w-4 text-cyan-300" /> LinkedIn</a>
              <a href={personal.github} target="_blank" className="inline-flex items-center gap-2"><Github className="h-4 w-4 text-cyan-300" /> GitHub</a>
            </div>
          </div>

          <motion.div data-reveal initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative">
            <div className="glow-border glass relative overflow-hidden rounded-[2rem] p-4 shadow-glass">
              <div className="absolute inset-0 bg-hero-grid grid-mask opacity-35" />
              <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-white/10 to-white/5 p-4">
                <Image src="/assets/headshot.jpg" alt="Syed Amer professional headshot" width={877} height={877} priority className="mx-auto rounded-[1.5rem] object-cover" />
              </div>
              <div className="relative mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Location</p>
                  <p className="mt-2 flex items-center gap-2 font-medium text-white"><MapPin className="h-4 w-4 text-cyan-300" /> {personal.location}</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Contact</p>
                  <p className="mt-2 flex items-center gap-2 font-medium text-white"><Phone className="h-4 w-4 text-cyan-300" /> {personal.phone}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      <section className="pb-6">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {highlights.map((item) => (
              <AnimatedCounter key={item.label} value={item.value} suffix={item.suffix} label={item.label} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-8">
        <Container>
          <div className="glass overflow-hidden rounded-full py-3">
            <div className="marquee-track flex animate-marquee gap-10 px-6 text-sm uppercase tracking-[0.28em] text-slate-300">
              {repeatedStack.map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="about" className="py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div data-reveal>
            <SectionHeading eyebrow="About" title="Analytics with business clarity and premium execution" description={intro} />
          </div>
          <div data-reveal className="grid gap-4">
            <div className="glass rounded-[2rem] p-6">
              <h3 className="font-display text-2xl font-semibold">Core strengths</h3>
              <p className="mt-3 text-slate-300">Power BI, SQL, Python, Excel, dashboard design, exploratory data analysis, data cleaning, KPI reporting, and AI-powered analytics workflows.</p>
            </div>
            <div className="glass rounded-[2rem] p-6">
              <h3 className="font-display text-2xl font-semibold">Working style</h3>
              <p className="mt-3 text-slate-300">I prioritize clarity, stakeholder-ready storytelling, structured datasets, and measurable business outcomes over purely technical dashboards.</p>
            </div>
          </div>
        </Container>
      </section>

      <section id="experience" className="py-20">
        <Container>
          <div data-reveal>
            <SectionHeading eyebrow="Experience" title="A timeline of reporting, analytics, and operations support" description="Professional experience shaped around analysis, dashboarding, operational visibility, and high-accuracy data handling." />
          </div>
          <div className="mt-12 grid gap-6">
            {experience.map((item, index) => (
              <div key={item.title} data-reveal className="timeline-line glass relative rounded-[2rem] p-6 pl-12">
                <div className="absolute left-6 top-6 h-4 w-4 rounded-full bg-cyan-300 ring-8 ring-cyan-300/15" />
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Role {index + 1}</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-cyan-300">{item.company} · {item.location}</p>
                  </div>
                  <div className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300">{item.period}</div>
                </div>
                <ul className="mt-6 space-y-3 text-slate-300">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-blue-400" /> <span>{bullet}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="education" className="py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div data-reveal>
            <SectionHeading eyebrow="Education" title="Academic foundation in computer science and analytical thinking" description="Built on computer science engineering with supporting academic milestones in Hyderabad." />
            <div className="mt-10 grid gap-4">
              {education.map((item) => (
                <div key={item.school} className="glass rounded-[2rem] p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{item.year}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">{item.degree}</h3>
                  <p className="mt-1 text-cyan-300">{item.focus}</p>
                  <p className="mt-3 text-slate-300">{item.school} · {item.location}</p>
                </div>
              ))}
            </div>
          </div>
          <div id="skills" data-reveal>
            <SectionHeading eyebrow="Skills" title="Tools and capabilities for BI, reporting, and data storytelling" description="A focused stack for analytics delivery across dashboards, SQL querying, automation, and business insight generation." />
            <div className="mt-10 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 shadow-glass">{skill}</span>
              ))}
            </div>
            <div className="mt-8 glass rounded-[2rem] p-6">
              <h3 className="font-display text-2xl font-semibold">Tech Stack</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {techStack.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-slate-300">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="projects" className="py-20">
        <Container>
          <div data-reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Projects" title="Premium case studies and analytics showcases" description="Feature cards built for storytelling, hover interaction, and a clean executive-grade presentation style." />
            <div className="flex flex-wrap gap-2">
              {categories.map((item) => (
                <button key={item} onClick={() => setFilter(item)} className={`rounded-full px-4 py-2 text-sm transition ${filter === item ? 'bg-white text-slate-950' : 'border border-white/10 bg-white/5 text-slate-300'}`}>
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project) => (
              <div key={project.title} data-reveal>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div data-reveal>
            <SectionHeading eyebrow="Achievements" title="Metrics and outcomes that matter" description="A concise showcase of business-facing improvements reflected in the resume and portfolio direction." />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="glass rounded-[2rem] p-6"><p className="text-sm uppercase tracking-[0.24em] text-slate-400">Automation</p><p className="mt-3 text-3xl font-bold text-white">40% reduction</p><p className="mt-2 text-slate-300">Estimated cut in manual reporting effort through dashboard consolidation and workflow automation.</p></div>
              <div className="glass rounded-[2rem] p-6"><p className="text-sm uppercase tracking-[0.24em] text-slate-400">Quality</p><p className="mt-3 text-3xl font-bold text-white">95%+ accuracy</p><p className="mt-2 text-slate-300">Maintained strong dataset quality across cleaned, analyzed, and reported deliverables.</p></div>
            </div>
          </div>
          <div data-reveal>
            <SectionHeading eyebrow="Services" title="How this portfolio positions Syed professionally" description="Service-style blocks for recruiters, hiring managers, and clients reviewing analytics capability." />
            <div className="mt-10 grid gap-4">
              {services.map((item) => (
                <div key={item.title} className="glass rounded-[2rem] p-6">
                  <div className="flex items-start gap-4">
                    <div className="rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-3"><BriefcaseBusiness className="h-5 w-5 text-cyan-300" /></div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-slate-300">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="certificates" className="py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div data-reveal>
            <SectionHeading eyebrow="Certificates" title="Ready for current and future credential highlights" description="Certificate cards included as requested, clearly marked as placeholders where completion details were not supplied." />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {certificates.map((item) => (
                <div key={item.title} className="glass rounded-[2rem] p-6">
                  <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-slate-300">{item.status}</p>
                </div>
              ))}
            </div>
          </div>
          <div data-reveal>
            <SectionHeading eyebrow="GitHub Activity" title="Code showcase and repository-ready presentation" description="This section promotes open-source visibility and directs visitors to GitHub for repositories, project code, and future activity." />
            <div className="mt-10 grid gap-4">
              <div className="glass rounded-[2rem] p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">GitHub Profile</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">amersd26</h3>
                <p className="mt-3 text-slate-300">Portfolio-ready GitHub callout with space to link live repositories, contribution activity, and polished project READMEs.</p>
                <a href={personal.github} target="_blank" className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-400">Visit GitHub <ArrowUpRight className="h-4 w-4" /></a>
              </div>
              <div className="glass rounded-[2rem] p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Testimonials</p>
                <div className="mt-4 grid gap-4">
                  {testimonials.map((item) => (
                    <div key={item.title} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                      <h4 className="font-medium text-white">{item.title}</h4>
                      <p className="mt-2 text-sm text-slate-300">{item.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="contact" className="py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div data-reveal>
            <SectionHeading eyebrow="Contact" title="Let’s build clearer business insights together" description="Structured contact details, resume access, and a validated contact form for recruiters, hiring teams, and collaborators." />
            <div className="mt-10 grid gap-4">
              <a href={`mailto:${personal.email}`} className="glass rounded-[2rem] p-5 text-slate-200 transition hover:border-cyan-400"><Mail className="mb-3 h-5 w-5 text-cyan-300" /> {personal.email}</a>
              <a href={`tel:${personal.phone.replace(/\s+/g, '')}`} className="glass rounded-[2rem] p-5 text-slate-200 transition hover:border-cyan-400"><Phone className="mb-3 h-5 w-5 text-cyan-300" /> {personal.phone}</a>
              <a href={personal.linkedin} target="_blank" className="glass rounded-[2rem] p-5 text-slate-200 transition hover:border-cyan-400"><Linkedin className="mb-3 h-5 w-5 text-cyan-300" /> LinkedIn Profile</a>
              <a href={personal.resume} target="_blank" className="glass rounded-[2rem] p-5 text-slate-200 transition hover:border-cyan-400"><Download className="mb-3 h-5 w-5 text-cyan-300" /> Resume PDF</a>
            </div>
          </div>
          <div data-reveal>
            <ContactForm />
          </div>
        </Container>
      </section>

      <footer className="border-t border-white/10 py-10">
        <Container className="flex flex-col gap-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Syed Amer. Premium analytics portfolio built with Next.js, TypeScript, and Tailwind CSS.</p>
          <div className="flex gap-4">
            <a href={personal.linkedin} target="_blank">LinkedIn</a>
            <a href={personal.github} target="_blank">GitHub</a>
            <a href={personal.resume} target="_blank">Resume</a>
          </div>
        </Container>
      </footer>

      <a href="#home" aria-label="Back to top" className="glass fixed bottom-6 right-6 z-40 rounded-full p-3 shadow-glass transition hover:-translate-y-1">
        <ChevronUp className="h-5 w-5" />
      </a>
    </main>
  );
}
