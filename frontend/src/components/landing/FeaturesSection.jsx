import React from 'react';
import { Wrench, Factory, ArrowRight } from 'lucide-react';
import workforceBannerImg from '../../assets/workforce-banner.jpg';
import siteSpotlightImg from '../../assets/site-spotlight.jpg';

export default function FeaturesSection() {
  const services = [
    {
      icon: Wrench,
      image: workforceBannerImg,
      title: 'Technical & Skilled Staffing',
      desc: 'Connecting skilled technicians, engineers, and specialists to power your technical projects.',
      tags: ['Technicians', 'Engineers', 'Specialists'],
    },
    {
      icon: Factory,
      image: siteSpotlightImg,
      title: 'Industrial Workforce',
      desc: 'Providing reliable labor for manufacturing, logistics, maintenance, construction, and plant operations.',
      tags: ['Manufacturing', 'Logistics', 'Maintenance', 'Construction', 'Plant Operations'],
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-24 bg-white/40 border-y border-white/80 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-white shadow-sm text-[#5145E5] text-[11px] font-extrabold uppercase tracking-[0.22em]">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#20264A] tracking-tight leading-tight">
            Delivering high-quality manpower and recruitment solutions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto items-stretch">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-white/85 backdrop-blur-xl rounded-3xl border border-white shadow-[0_22px_55px_-16px_rgba(38,57,200,0.15)] hover:shadow-[0_30px_65px_-14px_rgba(81,69,229,0.24)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
            >
              {/* Photography Header */}
              <div className="relative h-56 sm:h-64 overflow-hidden bg-[#20264A]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#20264A]/85 via-[#2639C8]/25 to-transparent" />
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#20264A] text-[11px] font-extrabold tracking-wider shadow-sm">
                  0{i + 1}
                </span>
                <div className="absolute bottom-4 left-6 flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-[#5B4DF0] to-[#2639C8] text-white shadow-lg">
                    <service.icon size={22} />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <p className="text-base font-normal text-[#47507A] leading-relaxed mb-6">
                  {service.desc}
                </p>

                <div className="space-y-5 pt-5 border-t border-[#5145E5]/10">
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg bg-[#EDE9FF] text-[#5145E5] text-xs font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5145E5] hover:text-[#2639C8] group-hover:translate-x-1 transition-all"
                  >
                    <span>Hire Workforce</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
