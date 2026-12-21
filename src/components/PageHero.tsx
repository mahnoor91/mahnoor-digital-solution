import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type Props = { eyebrow: string; title: string; description: string; image: string; imageAlt: string; primaryLabel?: string; primaryTo?: string; secondaryLabel?: string; secondaryTo?: string };

export const PageHero: React.FC<Props> = ({ eyebrow, title, description, image, imageAlt, primaryLabel = 'Start a Project', primaryTo = '/contact', secondaryLabel, secondaryTo }) => (
  <section className="page-hero relative overflow-hidden bg-[#071B3D] text-white pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
    <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
    <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
    <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
      <div className="max-w-2xl">
        <p className="mb-5 text-xs font-bold uppercase tracking-[.22em] text-sky-300">{eyebrow}</p>
        <h1 className="mb-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mb-8 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">{description}</p>
        <div className="flex flex-wrap gap-3">
          <Link to={primaryTo} className="inline-flex items-center gap-2 rounded-full bg-sky-300 px-6 py-3.5 text-sm font-bold text-[#071B3D] shadow-lg transition hover:-translate-y-0.5 hover:bg-sky-200">{primaryLabel}<ArrowRight className="h-4 w-4" /></Link>
          {secondaryLabel && secondaryTo && <Link to={secondaryTo} className="inline-flex items-center rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">{secondaryLabel}</Link>}
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
        <div className="hero-image-float relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 p-2 shadow-2xl shadow-black/30">
          <img src={image} alt={imageAlt} className="h-[280px] w-full rounded-[1.5rem] object-cover sm:h-[390px]" />
          <div className="absolute inset-x-2 bottom-2 rounded-b-[1.5rem] bg-gradient-to-t from-[#06142E]/85 to-transparent px-6 pb-6 pt-16"><span className="text-xs font-semibold uppercase tracking-[.18em] text-sky-300">Mahnoor Digital Solution</span></div>
        </div>
        <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/15 bg-[#102D5C]/95 px-5 py-4 shadow-xl sm:block"><p className="text-xs text-slate-300">Thoughtful digital work</p><p className="mt-1 text-sm font-bold text-white">Designed around your business</p></div>
      </div>
    </div>
  </section>
);
