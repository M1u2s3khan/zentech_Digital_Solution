import { useState } from 'react';
import { COURSES } from '../data/data';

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
            {COURSES.length} job-ready courses. Beginner to advanced. Live mentors, real projects, placement support.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-8">
          <div className="flex gap-2 flex-wrap">
            {FILTERS.map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  filter === f
                    ? 'bg-yellow-400 text-neutral-900'
                    : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
                }`}>
                {f}
              </button>
            ))}
          </div>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses..."
            className="bg-white/5 border border-white/10 rounded-full px-5 py-2.5 text-white text-sm focus:border-yellow-400 outline-none w-full md:w-72" />
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-slate-400 py-16">No courses found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filtered.map((c) => (
              <article key={c.slug}
                className="group bg-white/[0.03] border border-white/10 rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden hover:border-yellow-400/30 transition flex flex-col">
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <img src={c.img} alt={c.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f11] to-transparent" />
                  {c.badge && (
                    <span className="absolute top-4 right-4 bg-yellow-400 text-neutral-900 text-xs font-semibold px-3 py-1 rounded-full">
                      {c.badge}
                    </span>
                  )}
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-slate-400 text-xs mb-3">
                    <span>{c.duration}</span><span>·</span><span>{c.hours}</span>
                  </div>
                  <h3 className="font-dm-sans text-lg sm:text-xl font-light tracking-tight mb-2 text-white">
                    {c.name}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{c.short}</p>
                  <div className="pt-4 mt-2 border-t border-white/5 flex items-center justify-between gap-3 flex-wrap">
                    <div>
                      <span className="text-yellow-400 font-semibold text-lg">₹{c.price.toLocaleString('en-IN')}</span>
                      <span className="text-slate-500 text-xs line-through ml-2">₹{c.oldPrice.toLocaleString('en-IN')}</span>
                    </div>
                    <a href={`#/courses/${c.slug}`}
                      className="bg-yellow-400/10 hover:bg-yellow-400 text-yellow-400 hover:text-neutral-900 text-xs font-semibold px-4 py-2 rounded-full transition inline-flex items-center gap-1.5">
                      View Details
                      <iconify-icon icon="solar:arrow-right-linear"></iconify-icon>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}