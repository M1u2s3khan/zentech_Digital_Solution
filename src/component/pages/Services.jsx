import { SERVICES } from '../data/data';

export default function Services() {
  return (
    <section className="pt-28 sm:pt-32 pb-16 sm:pb-20">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-yellow-400 text-xs sm:text-sm font-medium tracking-wider uppercase block mb-3">
            Our Services
          </span>
          <h1 className="font-dm-sans text-[2rem] sm:text-[2.75rem] lg:text-[3.75rem] font-light tracking-tight leading-tight text-white">
            Web, Software & <span className="text-yellow-400">Digital Marketing</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto mt-4 text-sm lg:text-base">
            End-to-end digital solutions for growing businesses — from websites to ads to SEO.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((s) => (
            <a key={s.slug} href={`#/services/${s.slug}`}
               className="group bg-white/[0.03] border border-white/10 rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden hover:border-yellow-400/30 transition flex flex-col">
              <div className="relative h-44 sm:h-48 overflow-hidden">
                <img src={s.img} alt={s.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f11] to-transparent" />
                <div className="absolute top-4 left-4 w-10 h-10 bg-yellow-400/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                  <iconify-icon icon={s.icon} className="text-yellow-400 text-xl"></iconify-icon>
                </div>
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <h3 className="font-dm-sans text-lg sm:text-xl font-light tracking-tight mb-1 text-white">
                  {s.name}
                </h3>
                <p className="text-yellow-400 text-xs mb-3">{s.tagline}</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{s.short}</p>
                <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-3">
                  <span className="text-yellow-400 font-semibold text-sm">{s.price}</span>
                  <span className="text-slate-300 text-sm group-hover:text-yellow-400 transition flex items-center gap-1">
                    View Details <iconify-icon icon="solar:arrow-right-linear"></iconify-icon>
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}