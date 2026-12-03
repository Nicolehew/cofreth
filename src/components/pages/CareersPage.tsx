'use client';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import { ArrowRight, Mail, Phone, MapPin, CheckCircle2, Maximize2, Briefcase, Users, TrendingUp, Heart, Shield, Zap, Building2, Leaf, Cpu, HardHat, BarChart2 } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useLanguage } from '@/contexts/LanguageContext';

// Both recipients get every application; comma-separated is the RFC 6068 form
// for multiple mailto: addressees.
const CAREERS_EMAILS = ['hr@cofreth.com.my'];
const CAREERS_MAILTO = CAREERS_EMAILS.join(',');

const JOB_POSTER = '/careers/facilities-maintenance-technician.jpg';
const HR_CONTACTS = [
  { name: 'Niza', phone: '016-336 9881', tel: '+60163369881' },
  { name: 'Masnita', phone: '016-923 5190', tel: '+60169235190' },
];

const perkIcons = [TrendingUp, Shield, Heart, Zap, Users, Briefcase];
const areaColors = ['#6BBD45', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ef4444'];
const areaIcons = [Building2, Zap, Leaf, Cpu, HardHat, BarChart2];

function PerkCard({ title, desc, i }: { title: string; desc: string; i: number }) {
  const reveal = useScrollReveal(0.05);
  const Icon = perkIcons[i];
  return (
    <div ref={reveal.ref} className="transition-all duration-700"
      style={{ opacity: reveal.visible ? 1 : 0, transform: reveal.visible ? 'none' : 'translateY(30px)', transitionDelay: `${i * 80}ms` }}>
      <div className="group bg-white/8 border border-white/10 hover:border-[#6BBD45]/50 hover:bg-white/14 rounded-2xl p-8 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <div className="w-16 h-16 rounded-2xl bg-[#6BBD45] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300" style={{ boxShadow: '0 4px 14px rgba(107,189,69,0.35)' }}>
          <Icon size={28} className="text-white" />
        </div>
        <h3 className="font-black text-white mb-3 text-xl">{title}</h3>
        <p className="text-white/70 leading-relaxed text-base">{desc}</p>
      </div>
    </div>
  );
}

function AreaCard({ title, desc, i }: { title: string; desc: string; i: number }) {
  const reveal = useScrollReveal(0.05);
  const Icon = areaIcons[i];
  const color = areaColors[i];
  return (
    <div ref={reveal.ref} className="transition-all duration-700"
      style={{ opacity: reveal.visible ? 1 : 0, transform: reveal.visible ? 'none' : 'translateY(30px)', transitionDelay: `${i * 70}ms` }}>
      <a href={`mailto:${CAREERS_MAILTO}?subject=${encodeURIComponent(`Talent Pool: ${title}`)}`}
        className="group flex items-start gap-5 bg-white border border-gray-200 hover:border-[#6BBD45]/50 rounded-2xl p-7 h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer shadow-sm">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300"
          style={{ background: color + '18' }}>
          <Icon size={26} style={{ color }} />
        </div>
        <div className="flex-1">
          <h3 className="font-black text-[#1B3A2D] group-hover:text-[#6BBD45] transition-colors mb-2 text-xl">{title}</h3>
          <p className="text-gray-500 leading-relaxed text-base">{desc}</p>
        </div>
        <ArrowRight size={18} className="text-gray-300 group-hover:text-[#6BBD45] transition-all duration-200 shrink-0 mt-1 group-hover:translate-x-1" />
      </a>
    </div>
  );
}

function JobList({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <div className="mb-7">
      <h4 className="font-black text-[#1B3A2D] uppercase tracking-widest mb-3 text-sm">{label}</h4>
      <ul className="space-y-2.5">
        {items.map(item => (
          <li key={item} className="flex items-start gap-3 text-gray-600 leading-relaxed text-base">
            <CheckCircle2 size={18} className="text-[#6BBD45] shrink-0 mt-1" />
            <span className="min-w-0 break-words">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CareersPage() {
  const openings = useScrollReveal(0.05);
  const pool   = useScrollReveal();
  const { t } = useLanguage();
  const p = t.pages.careers;

  return (
    <>
      <PageHero
        bgImage="https://images.unsplash.com/photo-1521737604082-14b2d77a0c0b?auto=format&fit=crop&w=1920&q=90"
        eyebrow={p.heroEyebrow}
        eyebrowSub={p.heroEyebrowSub}
        title={<>{p.heroTitle1}<br /><span className="text-[#6BBD45]">{p.heroTitleAccent}</span></>}
        subtitle={p.heroSubtitle}
        stats={[
          ...['38+', '30+', '5×', '5'].map((num, i) => ({ num, label: p.heroStats[i] })),
        ]}
      />

      {/* ── Life at Cofreth — human photos ── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-8 h-0.5 bg-[#6BBD45]" />
              <span className="text-[#6BBD45] text-sm font-semibold tracking-widest uppercase">{p.lifeEyebrow}</span>
              <div className="w-8 h-0.5 bg-[#6BBD45]" />
            </div>
            <h2 className="text-3xl font-black text-[#1B3A2D]">{p.lifeTitle}</h2>
          </div>
          {/* Asymmetric photo grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
            <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden h-72 md:h-auto">
              <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
                alt="Engineer inspecting building systems" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="rounded-2xl overflow-hidden h-36">
              <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80"
                alt="Technician at work" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="rounded-2xl overflow-hidden h-36">
              <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=600&q=80"
                alt="Team meeting" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="rounded-2xl overflow-hidden h-36">
              <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80"
                alt="Building engineer" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="rounded-2xl overflow-hidden h-36">
              <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=600&q=80"
                alt="Professionals collaborating" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl overflow-hidden h-40">
              <img src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=600&q=80"
                alt="Modern facility" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="rounded-2xl overflow-hidden h-40">
              <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=600&q=80"
                alt="Office environment" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="rounded-2xl overflow-hidden h-40">
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80"
                alt="Professional workspace" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Cofreth ── */}
      <section className="py-24 bg-[#1B3A2D]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-[#6BBD45]" />
              <span className="text-[#6BBD45] text-sm font-semibold tracking-widest uppercase">{p.whyEyebrow}</span>
              <div className="w-8 h-0.5 bg-[#6BBD45]" />
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white">{p.whyTitle}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {p.perks.map((perk, i) => <PerkCard key={i} title={perk.title} desc={perk.desc} i={i} />)}
          </div>
        </div>
      </section>

      {/* ── Current Openings ── */}
      <section id="openings" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div ref={openings.ref} className="transition-all duration-700"
            style={{ opacity: openings.visible ? 1 : 0, transform: openings.visible ? 'none' : 'translateY(30px)' }}>
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-8 h-0.5 bg-[#6BBD45]" />
                <span className="text-[#6BBD45] text-sm font-semibold tracking-widest uppercase">{p.openingsEyebrow}</span>
                <div className="w-8 h-0.5 bg-[#6BBD45]" />
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-[#1B3A2D]">{p.openingsTitle}</h2>
            </div>

            <article className="grid grid-cols-1 lg:grid-cols-[5fr_6fr] bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-xl">
              <a href={JOB_POSTER} target="_blank" rel="noopener noreferrer"
                className="group flex flex-col items-center justify-start gap-4 bg-gray-50 p-5 md:p-7">
                <Image src={JOB_POSTER} width={1206} height={1280} sizes="(min-width: 1024px) 480px, 100vw"
                  alt={`${p.job.title} — ${p.job.location}`}
                  className="w-full h-auto rounded-2xl shadow-md transition-shadow group-hover:shadow-xl" />
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3A2D] group-hover:text-[#6BBD45] transition-colors">
                  <Maximize2 size={15} /> {p.job.viewPoster}
                </span>
              </a>

              <div className="min-w-0 p-6 md:p-10">
                <div className="inline-flex items-center gap-2 bg-[#6BBD45]/10 border border-[#6BBD45]/30 rounded-full px-4 py-1.5 mb-4">
                  <span className="w-2 h-2 bg-[#6BBD45] rounded-full animate-pulse" />
                  <span className="text-sm font-bold text-[#1B3A2D]">{p.job.badge}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-[#1B3A2D] leading-tight mb-3">{p.job.title}</h3>
                <p className="flex items-center gap-2 text-gray-500 font-semibold mb-8 text-base">
                  <MapPin size={18} className="text-[#6BBD45]" /> {p.job.location}
                </p>

                <JobList label={p.job.responsibilitiesLabel} items={p.job.responsibilities} />
                <JobList label={p.job.requirementsLabel} items={p.job.requirements} />

                <div className="border-t border-gray-100 pt-7">
                  <a href={`mailto:${CAREERS_MAILTO}?subject=${encodeURIComponent('Application: Facilities Maintenance Technician (Sepang)')}`}
                    className="inline-flex items-center justify-center gap-2 bg-[#6BBD45] hover:bg-[#5aa838] text-white font-bold px-10 py-4 rounded-full transition-all hover:-translate-y-0.5">
                    {p.job.apply} <ArrowRight size={18} />
                  </a>
                  <p className="text-gray-500 mt-4 text-sm">
                    {p.job.emailHint} <a href={`mailto:${CAREERS_MAILTO}`} className="block sm:inline font-bold text-[#1B3A2D] hover:text-[#6BBD45] break-all">{CAREERS_MAILTO}</a>
                  </p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-3 text-sm">
                    <span className="text-gray-500">{p.job.contactLabel}:</span>
                    {HR_CONTACTS.map(h => (
                      <a key={h.tel} href={`tel:${h.tel}`} className="inline-flex items-center gap-2 font-bold text-[#1B3A2D] hover:text-[#6BBD45] transition-colors">
                        <Phone size={15} className="text-[#6BBD45]" /> {h.name} {h.phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── Talent Pool ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div ref={pool.ref} className="text-center mb-14 transition-all duration-700"
            style={{ opacity: pool.visible ? 1 : 0, transform: pool.visible ? 'none' : 'translateY(30px)' }}>
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-[#6BBD45]" />
              <span className="text-[#6BBD45] text-sm font-semibold tracking-widest uppercase">{p.poolEyebrow}</span>
              <div className="w-8 h-0.5 bg-[#6BBD45]" />
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-[#1B3A2D] mb-4">{p.poolTitle}</h2>
            <p className="text-gray-600 max-w-xl mx-auto leading-relaxed text-lg">{p.poolBody}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {p.areas.map((area, i) => <AreaCard key={i} title={area.title} desc={area.desc} i={i} />)}
          </div>
        </div>
      </section>

      {/* ── Spontaneous Application CTA ── */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gradient-to-br from-[#0F2419] to-[#1B3A2D] rounded-3xl p-10 md:p-14 text-white text-center border border-[#6BBD45]/20">
            <div className="w-14 h-14 bg-[#6BBD45]/15 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Mail size={28} className="text-[#6BBD45]" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black mb-4">{p.cvTitle}</h2>
            <p className="text-gray-300 max-w-xl mx-auto mb-8 leading-relaxed text-base">{p.cvBody}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`mailto:${CAREERS_MAILTO}?subject=${encodeURIComponent('Spontaneous Application — Cofreth')}`}
                className="inline-flex items-center justify-center gap-2 bg-[#6BBD45] hover:bg-[#5aa838] text-white font-bold px-10 py-4 rounded-full transition-all hover:-translate-y-0.5">
                {p.cvBtn1} <ArrowRight size={18} />
              </a>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {CAREERS_EMAILS.map(email => (
                <a key={email} href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#6BBD45] transition-colors break-all">
                  <Mail size={16} className="text-[#6BBD45] shrink-0" />{email}
                </a>
              ))}
            </div>
            <div className="mt-5 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-500">
              <span>📍 Kuala Lumpur, Malaysia</span>
              <span>⏱ We respond within 5 business days</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
