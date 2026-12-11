import { COURSES, WHATSAPP } from '../data/data';

export default function CourseDetail({ slug }) {
  const course = COURSES.find((c) => c.slug === slug);

  if (!course) {
    return (
      <section className="pt-32 pb-20 text-center">
        <h1 className="text-3xl text-white mb-4">Course not found</h1>
        <a href="#/courses" className="text-yellow-400">← Back to all courses</a>
      </section>
    );
  }

  const enrollUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi! I'm interested in the ${course.name} course. Please share details.`)}`;

  return (
    <section className="pt-28 sm:pt-32 pb-16 sm:pb-20">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <a href="#/courses" className="inline-flex items-center gap-2 text-slate-400 hover:text-yellow-400 text-sm mb-6 transition">
          <iconify-icon icon="solar:arrow-left-linear"></iconify-icon> All Courses
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Left: Image */}
          <div className="relative rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden shadow-2xl">
            <img src={course.img} alt={course.name} className="w-full h-64 sm:h-96 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f11]/70 to-transparent" />
            {course.badge && (
              <span className="absolute top-5 right-5 bg-yellow-400 text-neutral-900 text-xs font-semibold px-3 py-1.5 rounded-full">
                {course.badge}
              </span>
            )}
          </div>

          {/* Right: Info */}
          <div>
            <div className="flex flex-wrap gap-3 text-xs mb-4">
              <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-slate-300">{course.duration}</span>
              <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-slate-300">{course.hours}</span>
              <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-slate-300">{course.level}</span>
              <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-slate-300">{course.mode}</span>
            </div>

            <h1 className="font-dm-sans text-[2rem] sm:text-[2.5rem] lg:text-[3rem] font-light text-white leading-tight mb-4">
              {course.name}
            </h1>
            <p className="text-slate-300 leading-relaxed mb-6">{course.desc}</p>

            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 sm:p-6 mb-6">
              <div className="flex items-baseline gap-3 mb-4 flex-wrap">
                <span className="text-yellow-400 font-dm-sans text-3xl sm:text-4xl font-light">
                  ₹{course.price.toLocaleString('en-IN')}
                </span>
                <span className="text-slate-500 text-sm line-through">₹{course.oldPrice.toLocaleString('en-IN')}</span>
                <span className="text-green-400 text-xs font-semibold bg-green-400/10 px-2 py-1 rounded-full">
                  {Math.round((1 - course.price / course.oldPrice) * 100)}% OFF
                </span>
              </div>
              <a href={enrollUrl} target="_blank" rel="noopener noreferrer"
                className="block text-center bg-yellow-400 text-neutral-900 font-semibold py-3.5 rounded-full hover:bg-yellow-300 transition">
                Enroll Now — Talk on WhatsApp
              </a>
              <p className="text-slate-500 text-xs text-center mt-3">EMI available · Free career assessment included</p>
            </div>

            <div>
              <h3 className="text-white font-dm-sans text-lg mb-3">What you get</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {course.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-300">
                    <iconify-icon icon="solar:check-circle-bold" className="text-yellow-400 mt-0.5"></iconify-icon>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Syllabus */}
        <div className="bg-white/[0.03] border border-white/10 rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-10">
          <h2 className="font-dm-sans text-2xl sm:text-3xl font-light text-white mb-6">
            Course <span className="text-yellow-400">Syllabus</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {course.syllabus.map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-white/[0.02] border border-white/5 rounded-xl p-4">
                <span className="flex-shrink-0 w-7 h-7 bg-yellow-400/10 text-yellow-400 text-xs font-semibold rounded-full flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="text-slate-300 text-sm leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center bg-gradient-to-br from-yellow-400/10 to-transparent border border-yellow-400/20 rounded-[1.5rem] p-8 sm:p-12">
          <h3 className="font-dm-sans text-2xl sm:text-3xl font-light text-white mb-3">
            Ready to start your <span className="text-yellow-400">{course.name}</span> journey?
          </h3>
          <p className="text-slate-400 text-sm mb-6 max-w-lg mx-auto">
            Talk to our counselor and reserve your seat for the next batch. Limited seats available.
          </p>
          <a href={enrollUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-yellow-400 text-neutral-900 font-medium px-8 py-3.5 rounded-full hover:bg-yellow-300 transition">
            <iconify-icon icon="simple-icons:whatsapp"></iconify-icon>
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}