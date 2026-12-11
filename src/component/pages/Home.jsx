import { useState } from 'react';
import {
  FAQS,
  SERVICES,
  FEATURES,
  STATS,
  TESTIMONIALS,
  PRICING,
  PHONE,
  WHATSAPP,
} from '../data/data';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ServicesPreview />
      <Features />
      <Stats />
      <Testimonials />
      <Pricing />
      <CTA />
      <FAQ />
      <Contact />
    </>
  );
}

// 1. HERO
function Hero() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(250,204,21,0.10),_transparent_35%)]" />
      <div className="relative max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex px-4 py-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 text-yellow-400 text-xs sm:text-sm font-medium mb-6">
            IT Courses &amp; Digital Services in Noida
          </span>
          <h1 className="font-dm-sans text-[2.5rem] sm:text-[4rem] lg:text-[5.25rem] leading-[1.05] font-light tracking-tight text-white">
            Build Your Bussiness Growth. <span className="text-yellow-400">Build the Business.</span>
          </h1>
          <p className="mt-6 text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed">
            ZenTech Digital Solution is a leading IT company in Noida, offering top-notch web development, software solutions, and digital marketing services. Our team of experts is dedicated to helping businesses thrive in the digital landscape.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <a href="#/services" className="bg-yellow-400 text-neutral-900 font-medium px-7 py-3.5 rounded-full hover:bg-yellow-300 transition">
              Explore Services
            </a>
            <a href="#contact" className="bg-white/5 border border-white/10 text-white px-7 py-3.5 rounded-full hover:bg-white/10 transition">
              Talk to a Counselor
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// 2. MARQUEE
function Marquee() {
  const items = ['Web Development', 'Software Development', 'Digital Marketing', 'Google Ads', 'Social Media Marketing', 'SEO Services'];
  return (
    <div className="border-y border-white/10 bg-white/[0.02] overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
        {items.map((item) => (
          <span key={item} className="text-slate-400 text-xs sm:text-sm">
            <span className="text-yellow-400 mr-2">•</span>{item}
          </span>
        ))}
      </div>
    </div>
  );
}

// 3. SERVICES PREVIEW (grid of 6 from SERVICES data)
function ServicesPreview() {
  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-yellow-400 text-xs sm:text-sm font-medium tracking-wider uppercase block mb-3">Our Services</span>
          <h2 className="font-dm-sans text-[1.6rem] sm:text-[2.25rem] lg:text-[3.75rem] font-light tracking-tight leading-tight text-white">
            Web Development & Digital Marketing <span className="text-yellow-400">Services in Noida</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.slice(0, 6).map((s) => (
            <a key={s.slug} href={`#/services/${s.slug}`}
               className="group bg-white/[0.03] border border-white/10 rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden hover:border-yellow-400/30 transition">
              <div className="relative h-44 sm:h-48 overflow-hidden">
                <img src={s.img} alt={s.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f11] to-transparent" />
                <div className="absolute top-4 left-4 w-10 h-10 bg-yellow-400/20 backdrop-blur-md border border-yellow-400/20 rounded-xl flex items-center justify-center">
                  <iconify-icon icon={s.icon} className="text-yellow-400 text-xl"></iconify-icon>
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-dm-sans text-lg sm:text-xl font-light mb-2 text-white">{s.name}</h3>
                <p className="text-slate-400 text-sm mb-4">{s.short}</p>
                <span className="text-yellow-400 font-semibold text-sm">{s.price}</span>
                <span className="ml-3 text-sm text-slate-300 group-hover:text-yellow-400 transition">Learn More →</span>
              </div>
            </a>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="#/services" className="inline-flex bg-white/5 border border-white/10 text-white px-6 py-3 rounded-full hover:bg-white/10 transition">
            View All Services →
          </a>
        </div>
      </div>
    </section>
  );
}

// 4. FEATURES
function Features() {
  return (
    <section id="features" className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-yellow-400 text-xs sm:text-sm font-medium tracking-wider uppercase block mb-3">Why ZenTech</span>
          <h2 className="font-dm-sans text-[1.6rem] sm:text-[2.25rem] lg:text-[3.75rem] font-light text-white">
            Training designed for <span className="text-yellow-400">real careers</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((feature) => (
            <article key={feature.title} className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center mb-5">
                <iconify-icon icon={feature.icon} className="text-yellow-400 text-2xl"></iconify-icon>
              </div>
              <h3 className="text-white font-medium mb-2">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// 5. STATS
function Stats() {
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

// 7. TESTIMONIALS
function Testimonials() {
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

// 8. PRICING
function Pricing() {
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
              <a href="#contact" className={`text-center font-medium px-5 py-3 rounded-full transition ${plan.popular ? 'bg-yellow-400 text-neutral-900 hover:bg-yellow-300' : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'}`}>
                Get Started
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// 9. CTA
function CTA() {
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

// 10. FAQ (map from FAQS, with toggle state)
function FAQ() {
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

// 11. CONTACT
function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const submitContact = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = `Hello! I'm ${form.get('name')}. Phone: ${form.get('phone')}. Course/Service: ${form.get('interest')}. Message: ${form.get('message') || 'Please contact me.'}`;
    setSubmitted(true);
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-yellow-400 text-xs sm:text-sm font-medium tracking-wider uppercase block mb-3">Contact Us</span>
          <h2 className="font-dm-sans text-[1.8rem] sm:text-[3rem] font-light text-white">
            Let's discuss your <span className="text-yellow-400">goals</span>
          </h2>
        </div>
        <form onSubmit={submitContact} className="bg-white/[0.03] border border-white/10 rounded-[1.5rem] p-5 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input required name="name" placeholder="Full Name" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-yellow-400 outline-none" />
          <input required name="phone" type="tel" placeholder="Phone Number" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-yellow-400 outline-none" />
          <input name="interest" placeholder="Course or Service" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-yellow-400 outline-none sm:col-span-2" />
          <textarea name="message" rows="4" placeholder="Your message" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-yellow-400 outline-none sm:col-span-2 resize-y" />
          <button type="submit" className="sm:col-span-2 bg-yellow-400 text-neutral-900 font-semibold py-3.5 rounded-full hover:bg-yellow-300 transition">
            Send via WhatsApp
          </button>
          {submitted && <p className="sm:col-span-2 text-green-400 text-sm text-center" role="status">WhatsApp opened with your details.</p>}
        </form>
        <div className="mt-5 flex flex-col sm:flex-row justify-center gap-4 text-sm text-slate-400">
          <a href={`tel:${PHONE}`} className="hover:text-yellow-400">{PHONE}</a>
          <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">WhatsApp: {WHATSAPP}</a>
        </div>
      </div>
    </section>
  );
}