import { SERVICES, WHATSAPP } from '../data/data';

export default function ServiceDetail({ slug }) {
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <section className="pt-32 pb-20 text-center">
        <h1 className="text-3xl text-white mb-4">Service not found</h1>
        <a href="#/services" className="text-yellow-400">← Back to all services</a>
      </section>
    );
  }

  const ctaUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi! I'm interested in your ${service.name} service. Please share details.`)}`;

  return (
    <section className="pt-28 sm:pt-32 pb-16 sm:pb-20">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <a href="#/services" className="inline-flex items-center gap-2 text-slate-400 hover:text-yellow-400 text-sm mb-6 transition">
          <iconify-icon icon="solar:arrow-left-linear"></iconify-icon> All Services
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          <div className="relative rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden shadow-2xl">
            <img src={service.img} alt={service.name} className="w-full h-64 sm:h-96 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f11]/70 to-transparent" />
          </div>

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-yellow-400/10 border border-yellow-400/20 rounded-full mb-4">
              <iconify-icon icon={service.icon} className="text-yellow-400"></iconify-icon>
              <span className="text-yellow-400 text-xs font-medium">{service.price}</span>
            </div>
            <h1 className="font-dm-sans text-[2rem] sm:text-[2.5rem] lg:text-[3rem] font-light text-white leading-tight mb-3">
              {service.name}
            </h1>
            <p className="text-yellow-400 text-sm mb-4">{service.tagline}</p>
            <p className="text-slate-300 leading-relaxed mb-6">{service.desc}</p>

            <a href={ctaUrl} target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-2 bg-yellow-400 text-neutral-900 font-semibold px-7 py-3.5 rounded-full hover:bg-yellow-300 transition">
              <iconify-icon icon="simple-icons:whatsapp"></iconify-icon>
              Get a Free Quote
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="bg-white/[0.03] border border-white/10 rounded-[1.5rem] p-6 sm:p-8">
            <h3 className="font-dm-sans text-xl text-white mb-4">What's Included</h3>
            <ul className="space-y-3">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-300">
                  <iconify-icon icon="solar:check-circle-bold" className="text-yellow-400 mt-0.5"></iconify-icon>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white/[0.03] border border-white/10 rounded-[1.5rem] p-6 sm:p-8">
            <h3 className="font-dm-sans text-xl text-white mb-4">Packages</h3>
            <ul className="space-y-3">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2 text-sm text-slate-300">
                  <iconify-icon icon="solar:star-bold" className="text-yellow-400 mt-0.5"></iconify-icon>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}