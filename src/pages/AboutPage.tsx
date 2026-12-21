import React from 'react';
import { PageHero } from '../components/PageHero';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Award,
  Globe,
  Clock,
  ShieldCheck,
  HeartHandshake,
  Cpu,
  Layers,
  Palette,
  Terminal,
} from 'lucide-react';
import { ASSETS, SITE_CONFIG, PROCESS_STEPS } from '../config/portfolioData';
import { WhyChooseMe } from '../components/WhyChooseMe';
import { CTASection } from '../components/CTASection';
import { usePageSEO } from '../hooks/usePageSEO';

export const AboutPage: React.FC = () => {

  usePageSEO(
    'About Mahnoor Naaz — Freelance Web Designer & Digital Solutions Specialist',
    'Learn about Mahnoor Naaz and Mahnoor Digital Solution, offering WordPress website design and creative digital services for businesses.'
  );
  const milestones = [
    { label: 'Years of Practice', value: '5+', description: 'Experience across website and digital design work.' },
    { label: 'Core Service Areas', value: '5+', description: 'Website design, creative design, content, SEO and digital support.' },
    { label: 'Remote Availability', value: 'Global', description: 'Available to discuss projects with businesses internationally.' },
  ];

  const pillars = [
    {
      title: 'Human-Centered Design',
      description:
        'Every button, font choice, and responsive layout is crafted with real people in mind. I prioritize legibility, speed, and seamless navigation over visual clutter.',
      icon: HeartHandshake,
    },
    {
      title: 'No Client Lock-In',
      description:
        'I build websites in Elementor and designs in Canva so that YOU own and control your assets. Every client receives video guides and master links for easy updates.',
      icon: ShieldCheck,
    },
    {
      title: 'AI Speed + Human Artistry',
      description:
        'I utilize modern AI tools (Claude, ChatGPT, Gemini, ElevenLabs) to cut research and drafting time in half, while personally reviewing and refining every pixel.',
      icon: Cpu,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#172222]">
      <PageHero eyebrow="About MDS" title="A thoughtful digital partner for growing businesses." description="Mahnoor Digital Solution brings together clear strategy, considered design and reliable website development to help businesses present themselves with confidence." image={ASSETS.workspaceAbout} imageAlt="Creative digital workspace" secondaryLabel="Explore Services" secondaryTo="/services" />

      {/* Professional Introduction & Background */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Column */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#06142E]">
                <img
                  src={ASSETS.heroFreelancer}
                  alt="Mahnoor Digital Specialist"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06142E]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#60A5FA] mb-1">
                    Mahnoor
                  </div>
                  <div className="font-display font-extrabold text-xl">
                    Founder & Lead Digital Specialist
                  </div>
                </div>
              </div>

              {/* Floating detail badge */}
              <div className="absolute -bottom-6 -right-2 sm:right-4 bg-white rounded-2xl p-4 shadow-xl border border-[#1769E0]/20 max-w-[240px]">
                <div className="flex items-center gap-2 text-[#0B2D66] mb-1">
                  <Globe className="w-4 h-4 text-[#60A5FA]" />
                  <span className="font-bold text-xs">Remote Worldwide</span>
                </div>
                <p className="text-[11px] text-[#526060]">
                  Delivering seamlessly across time zones with fluent English communication.
                </p>
              </div>
            </div>

            {/* Narrative Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B2D66]/10 text-[#0B2D66] text-xs sm:text-sm font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-4 h-4 text-[#60A5FA]" />
                <span>My Story & Mission</span>
              </div>

              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#06142E] tracking-tight leading-tight mb-6">
                A Dedicated Partner for Your Online Success
              </h2>

              <div className="space-y-4 text-[#526060] text-sm sm:text-base leading-relaxed mb-8">
                <p>
                  I created <strong className="text-[#06142E]">Mahnoor Digital Solution</strong> with a single mission: to eliminate the friction, delays, and confusing technical jargon that business owners encounter when trying to launch or scale their online presence.
                </p>
                <p>
                  Too many business owners are handed broken, sluggish websites built on complicated custom systems they can't manage themselves. My approach is different: I combine the unmatched versatility of <strong>WordPress & Elementor</strong> with the intuitive simplicity of <strong>Canva Pro templates</strong>. Where the project scope allows, I build with tools that make future text and image updates easier for you.
                </p>
                <p>
                  By thoughtfully embracing next-generation AI tools, I am able to prototype, draft, and organize assets in hours rather than weeks. This translates to faster turnaround times, lower overhead, and more attention invested in your unique brand narrative.
                </p>
              </div>

              {/* Key Values List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full mb-8">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#06142E] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#1769E0] shrink-0" />
                  <span>Bespoke, original layouts</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#06142E] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#1769E0] shrink-0" />
                  <span>Mobile & desktop responsiveness</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#06142E] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#1769E0] shrink-0" />
                  <span>Clear project milestones & deadlines</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#06142E] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#1769E0] shrink-0" />
                  <span>Complete post-launch handover training</span>
                </div>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#0B2D66] hover:bg-[#06142E] text-white font-bold text-sm px-7 py-3.5 rounded-full transition-all duration-150 shadow-md"
              >
                <span>Discuss Your Project Directly</span>
                <ArrowRight className="w-4 h-4 text-[#60A5FA]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Milestones & Experience Stats */}
      <section className="py-16 bg-[#F3F6FB] border-y border-[#1769E0]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-[#1769E0]/15 shadow-sm text-center sm:text-left flex flex-col justify-between"
              >
                <div>
                  <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B2D66] mb-2">
                    {m.value}
                  </div>
                  <div className="text-sm font-bold text-[#06142E] mb-2 uppercase tracking-wide">
                    {m.label}
                  </div>
                </div>
                <p className="text-xs text-[#526060] leading-relaxed">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Philosophies */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B2D66]/10 text-[#0B2D66] text-xs sm:text-sm font-bold uppercase tracking-wider mb-4">
              <span>My Philosophy</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#06142E] tracking-tight mb-4">
              Built on Principles That Prioritize Your Growth
            </h2>
            <p className="text-base text-[#526060]">
              Working with a freelancer should feel like a relief, not an ordeal. Here is what you can count on when we collaborate:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#F8FBFA] rounded-3xl p-8 border border-[#1769E0]/15 hover:border-[#1769E0]/40 transition-all hover:shadow-lg flex flex-col items-start"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#0B2D66] text-[#60A5FA] flex items-center justify-center mb-6 shadow-sm">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#06142E] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#526060] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Professional Approach & 4-Step Process */}
      <section className="py-20 bg-[#06142E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 border border-white/15">
              <span>Methodology</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-4">
              A Clear, Stress-Free 4-Step Process
            </h2>
            <p className="text-base text-white/80">
              No guesswork. From our initial conversation to post-launch handover, you always know what is happening next.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.number}
                className="bg-[#0B2D66]/80 rounded-3xl p-6 border border-[#1769E0]/50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-display font-extrabold text-3xl text-[#60A5FA]">
                      {step.number}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/10 text-white/90">
                      Phase {idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed mb-4">
                    {step.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-white/10 text-[11px] text-[#60A5FA] font-semibold">
                  Deliverables: {step.deliverables.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Me Matrix */}
      <WhyChooseMe />

      {/* Call To Action */}
      <CTASection
        title="Ready to Collaborate on Your Next Digital Project?"
        subtitle="Let's build a clean, high-performing website and memorable visual identity for your business."
      />
    </div>
  );
};
