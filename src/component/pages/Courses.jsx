import { useState } from 'react';
import {
  COURSES,
  FEATURES,
  STATS,
  TESTIMONIALS,
  PRICING,
  FAQS,
  WHATSAPP,
} from '../data/data';


const FILTERS = ['All', 'Development', 'Data & AI', 'Design', 'Programming'];

const COURSE_CATEGORY = {
  'full-stack-development': 'Development',
  'web-development': 'Development',
  'react-development': 'Development',
  'java-developer': 'Development',
  'python-developer': 'Development',
  'data-science': 'Data & AI',
  'ai-machine-learning': 'Data & AI',
  'advance-excel': 'Data & AI',
  'mysql-database': 'Data & AI',
  'ui-designing': 'Design',
  'graphic-designing': 'Design',
  'c-language': 'Programming',
  'cpp-language': 'Programming',
  'dsa': 'Programming',
};

export default function Courses() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = COURSES.filter((c) => {
    const matchCat = filter === 'All' || COURSE_CATEGORY[c.slug] === filter;
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      <section className="pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-yellow-400 text-xs sm:text-sm font-medium tracking-wider uppercase block mb-3">
              All Courses
            </span>
            <h1 className="font-dm-sans text-[2rem] sm:text-[2.75rem] lg:text-[3.75rem] font-light tracking-tight leading-tight text-white">
              Choose your <span className="text-yellow-400">career path</span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto mt-4 text-sm lg:text-base">
              {COURSES.length} job-ready courses. Beginner to advanced. Live mentors,
              real projects, placement support.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-8">
            <div className="flex gap-2 flex-wrap">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    filter === f
                      ? 'bg-yellow-400 text-neutral-900'
                      : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="bg-white/5 border border-white/10 rounded-full px-5 py-2.5 text-white text-sm focus:border-yellow-400 outline-none w-full md:w-72"
            />
          </div>

          {filtered.length === 0 ? (
            <p className="text-center text-slate-400 py-16">No courses found.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filtered.map((c) => (
                <article
                  key={c.slug}
                  className="group bg-white/[0.03] border border-white/10 rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden hover:border-yellow-400/30 transition flex flex-col"
                >
                  <div className="relative h-44 sm:h-48 overflow-hidden">
                    <img
                      src={c.img}
                      alt={c.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f11] to-transparent" />
                    {c.badge && (
                      <span className="absolute top-4 right-4 bg-yellow-400 text-neutral-900 text-xs font-semibold px-3 py-1 rounded-full">
                        {c.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-slate-400 text-xs mb-3">
                      <span>{c.duration}</span>
                      <span>·</span>
                      <span>{c.hours}</span>
                    </div>
                    <h3 className="font-dm-sans text-lg sm:text-xl font-light tracking-tight mb-2 text-white">
                      {c.name}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
                      {c.short}
                    </p>
                    <div className="pt-4 mt-2 border-t border-white/5 flex items-center justify-between gap-3 flex-wrap">
                      <div>
                        <span className="text-yellow-400 font-semibold text-lg">
                          ₹{c.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-slate-500 text-xs line-through ml-2">
                          ₹{c.oldPrice.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <a
                        href={`#/courses/${c.slug}`}
                        className="bg-yellow-400/10 hover:bg-yellow-400 text-yellow-400 hover:text-neutral-900 text-xs font-semibold px-4 py-2 rounded-full transition inline-flex items-center gap-1.5"
                      >
                        View Details
                        <iconify-icon icon="solar:arrow-right-linear" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <Features />
      <Stats />
      <Testimonials />
      <Pricing />
      <CourseCTA />
      <FAQ />
    </>
  );
}

/* ============ FEATURES — kept as a separate export ============ */
export function Features() {
  return (
    <section id="features" className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-yellow-400 text-xs sm:text-sm font-medium tracking-wider uppercase block mb-3">
            Why ZenTech
          </span>
          <h2 className="font-dm-sans text-[1.6rem] sm:text-[2.25rem] lg:text-[3.75rem] font-light text-white">
            Training designed for <span className="text-yellow-400">real careers</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-6"
            >
              <div className="w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center mb-5">
                <iconify-icon
                  icon={feature.icon}
                  className="text-yellow-400 text-2xl"
                />
              </div>
              <h3 className="text-white font-medium mb-2">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="py-12 border-y border-white/10 bg-white/[0.02]">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-yellow-400 font-dm-sans text-3xl sm:text-4xl font-light">
              {stat.value}{stat.suffix}
            </p>
            <p className="text-slate-400 text-xs sm:text-sm mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-yellow-400 text-xs sm:text-sm font-medium tracking-wider uppercase block mb-3">Student Stories</span>
          <h2 className="font-dm-sans text-[1.6rem] sm:text-[2.25rem] lg:text-[3.75rem] font-light text-white">
            Results that <span className="text-yellow-400">speak for themselves</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((testimonial) => (
            <article key={testimonial.name} className="bg-white/[0.03] border border-white/10 rounded-[1.5rem] p-6 sm:p-8">
              <p className="text-slate-300 text-sm leading-relaxed mb-6">"{testimonial.quote}"</p>
              <div className="flex items-center gap-3">
                <img src={testimonial.img} alt={testimonial.name} className="w-11 h-11 rounded-full object-cover" loading="lazy" />
                <div>
                  <p className="text-white text-sm font-medium">{testimonial.name}</p>
                  <p className="text-slate-500 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="py-16 sm:py-20 lg:py-24 bg-white/[0.02]">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-yellow-400 text-xs sm:text-sm font-medium tracking-wider uppercase block mb-3">Plans</span>
          <h2 className="font-dm-sans text-[1.6rem] sm:text-[2.25rem] lg:text-[3.75rem] font-light text-white">
            Choose how you <span className="text-yellow-400">want to learn</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {PRICING.map((plan) => (
            <article key={plan.name} className={`relative rounded-[1.5rem] p-6 sm:p-8 flex flex-col ${plan.popular ? 'border-2 border-yellow-400 bg-yellow-400/[0.04]' : 'border border-white/10 bg-white/[0.03]'}`}>
              {plan.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-neutral-900 text-xs font-semibold px-3 py-1 rounded-full">Most Popular</span>}
              <h3 className="text-white text-xl font-medium">{plan.name}</h3>
              <p className="text-slate-400 text-sm mt-1">{plan.tag}</p>
              <p className="mt-6 mb-6">
                <span className="text-yellow-400 text-3xl font-light">₹{plan.price.toLocaleString('en-IN')}</span>
                <span className="text-slate-500 text-sm">{plan.unit}</span>
              </p>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature.text} className={`flex items-center gap-2 text-sm ${feature.ok ? 'text-slate-300' : 'text-slate-600'}`}>
                    <iconify-icon icon={feature.ok ? 'solar:check-circle-bold' : 'solar:close-circle-bold'} className={feature.ok ? 'text-yellow-400' : 'text-slate-600'}></iconify-icon>
                    {feature.text}
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi! I'm interested in the ${plan.name} course plan.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-center font-medium px-5 py-3 rounded-full transition ${plan.popular ? 'bg-yellow-400 text-neutral-900 hover:bg-yellow-300' : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'}`}
              >
                Get Started
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CourseCTA() {
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center bg-gradient-to-br from-yellow-400/15 to-yellow-400/[0.03] border border-yellow-400/20 rounded-[2rem] px-6 py-10 sm:py-14">
          <h2 className="font-dm-sans text-[1.8rem] sm:text-[2.75rem] font-light text-white">
            Ready to start your <span className="text-yellow-400">career journey?</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-4 mb-7">Speak with a career counselor and find the right program for you.</p>
          <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-2 bg-yellow-400 text-neutral-900 font-semibold px-7 py-3.5 rounded-full hover:bg-yellow-300 transition">
            <iconify-icon icon="simple-icons:whatsapp"></iconify-icon>
            Talk on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24 bg-white/[0.02]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-yellow-400 text-xs sm:text-sm font-medium tracking-wider uppercase block mb-3">FAQ</span>
          <h2 className="font-dm-sans text-[1.6rem] sm:text-[2.25rem] lg:text-[3rem] font-light tracking-tight leading-tight text-white">
            Common <span className="text-yellow-400">questions</span>
          </h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <div key={i} className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left">
                <span className="font-medium text-white text-sm sm:text-base">{f.q}</span>
                <iconify-icon icon="solar:alt-arrow-down-linear"
                  className={`text-slate-400 text-xl transition-transform ${open === i ? 'rotate-180' : ''}`}></iconify-icon>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${open === i ? 'max-h-[400px]' : 'max-h-0'}`}>
                <p className="px-5 sm:px-6 pb-5 sm:pb-6 text-slate-400 text-sm leading-relaxed">{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}