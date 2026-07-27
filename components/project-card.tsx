'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, Github, PlayCircle } from 'lucide-react';
import Image from 'next/image';
import { Project } from '@/lib/data';

export function ProjectCard({ project }: { project: Project }) {
  const Button = ({ href, icon, label }: { href?: string; icon: React.ReactNode; label: string }) => (
    <a
      href={href || '#contact'}
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-400 hover:text-white"
    >
      {icon}
      {label}
      <ArrowUpRight className="h-4 w-4" />
    </a>
  );

  return (
    <motion.article whileHover={{ y: -8, rotateX: 4, rotateY: -4 }} transition={{ type: 'spring', stiffness: 160, damping: 16 }} className="group rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur-xl">
      <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
        <Image src={project.image} alt={project.title} width={1200} height={720} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-slate-950/70 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-300">{project.category}</div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{item}</span>
        ))}
      </div>
      <h3 className="mt-5 font-display text-2xl font-semibold text-white">{project.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>
      <p className="mt-3 text-sm font-medium text-cyan-300">{project.impact}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button href={project.github} icon={<Github className="h-4 w-4" />} label="GitHub" />
        <Button href={project.demo} icon={<PlayCircle className="h-4 w-4" />} label="Live Demo" />
        <Button href={project.caseStudy} icon={<FileText className="h-4 w-4" />} label="Case Study" />
      </div>
    </motion.article>
  );
}
