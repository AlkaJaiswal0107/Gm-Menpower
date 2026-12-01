import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, CheckCircle2, Users } from 'lucide-react';
import gwHeroImg from '../../assets/peoplesite-hero-bg.jpg';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[88vh] lg:min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden bg-[#F3F0FF]"
    >
      {/* Full-bleed Corporate Industrial Workforce Photography */}
      <img
        src={gwHeroImg}
        alt="GW Manpower technical engineers and industrial workforce team"
        className="absolute inset-0 w-full h-full object-cover object-right scale-[1.01]"
      />

      {/* Directional Pastel Lavender-Blue Overlay: crisp readability on left, vibrant photo on right */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(95deg, rgba(245, 242, 255, 0.96) 0%, rgba(241, 245, 255, 0.88) 38%, rgba(235, 241, 255, 0.45) 62%, rgba(226, 236, 255, 0.12) 100%)',
        }}
      />
      {/* Subtle Lavender-Indigo Ambient Glow & 3D Glass Sphere Accents */}
      <div
        className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full blur-[110px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(81, 69, 229, 0.16) 0%, rgba(168, 201, 255, 0) 70%)' }}
      />
      <div
        className="hidden lg:block absolute top-28 right-10 w-12 h-12 rounded-full opacity-85 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #A8C9FF 22%, #5E6AF4 62%, #2639C8 100%)',
          boxShadow: '0 16px 32px -10px rgba(38, 57, 200, 0.35)',
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F5F2FF] to-transparent pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-white text-[#5145E5] text-xs font-bold uppercase tracking-[0.16em] shadow-[0_6px_20px_-6px_rgba(81,69,229,0.2)]">
                <span className="w-2 h-2 rounded-full bg-[#5145E5] animate-pulse" />
                <span>GW Manpower and Recruitment Agency Inc.</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-extrabold text-[#20264A] tracking-tight leading-[1.08]">
                Connecting{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5145E5] to-[#2639C8]">Talent</span>{' '}
                to Opportunity
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-[#47507A] font-medium leading-relaxed max-w-2xl">
                Empowering workforce growth and providing reliable staffing solutions tailored to your industry needs.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a
                  href="#contact"
                  className="px-8 py-4 bg-gradient-to-r from-[#5B4DF0] via-[#5145E5] to-[#2639C8] hover:brightness-110 hover:-translate-y-0.5 text-white rounded-xl font-extrabold text-sm tracking-wide transition-all shadow-[0_14px_30px_-8px_rgba(81,69,229,0.5)] flex items-center justify-center gap-2.5 active:scale-[0.98]"
                >
                  <span>Hire Workforce</span>
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#services"
                  className="px-8 py-4 bg-white/90 hover:bg-white hover:-translate-y-0.5 backdrop-blur-md text-[#20264A] border border-white rounded-xl font-bold text-sm tracking-wide transition-all shadow-[0_10px_24px_-8px_rgba(38,57,200,0.16)] flex items-center justify-center active:scale-[0.98]"
                >
                  Explore Services
                </a>
              </div>

              {/* Core Values Strip from Existing Site */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8 border-t border-white/80 max-w-2xl">
                {[
                  { icon: Zap, label: 'Efficiency' },
                  { icon: CheckCircle2, label: 'Integrity' },
                  { icon: ShieldCheck, label: 'Safety' },
                  { icon: Users, label: 'Qualified Personnel' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/85 backdrop-blur-md border border-white shadow-[0_6px_18px_-6px_rgba(38,57,200,0.12)] hover:-translate-y-0.5 transition-all"
                  >
                    <item.icon size={16} className="text-[#5145E5] shrink-0" />
                    <span className="text-xs font-semibold text-[#20264A]">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Floating Glass Highlight Card on Desktop */}
          <div className="hidden lg:flex lg:col-span-5 justify-end items-end self-end pb-4">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="p-5 rounded-2xl bg-white/85 backdrop-blur-xl border border-white shadow-[0_24px_55px_-14px_rgba(32,38,74,0.22)] max-w-[270px] space-y-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5B4DF0] to-[#2639C8] text-white flex items-center justify-center shadow-md shrink-0">
                  <Users size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#5145E5]">Workforce Solutions</p>
                  <p className="text-xs font-extrabold text-[#20264A]">Short-Term &amp; Permanent</p>
                </div>
              </div>
              <p className="text-[11px] text-[#47507A] leading-relaxed font-medium">
                Dependable talent tailored to your technical and industrial industry needs.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
