import { useEffect, useState } from 'react';

export default function Navbar({ route }) {
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [route]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const links = [
    { label: 'Home', href: '#/' },
    { label: 'Courses', href: '#/courses' },
    { label: 'Services', href: '#/services' },
    { label: 'Why Us', href: '#features' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 nav-blur bg-[#0f0f11]/80">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between gap-3">
        <a href="#/" className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-yellow-400 rounded-lg flex items-center justify-center flex-shrink-0">
            <iconify-icon icon="solar:code-bold" className="text-neutral-900 text-lg sm:text-xl"></iconify-icon>
          </div>
          <span className="font-dm-sans font-semibold text-sm sm:text-lg lg:text-xl tracking-tight text-white whitespace-nowrap">
            ZenTech Digital <span className="text-yellow-400">Solution</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-slate-300 hover:text-yellow-400 transition">{l.label}</a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSddmp1XfmcjuXQsfD4Wb2umA5v9BX_Fj-nuW7UkvhCNfO_uiw/viewform?usp=dialog"
             target="_blank" rel="noopener noreferrer"
             className="bg-yellow-400 text-neutral-900 text-sm font-medium px-5 py-2.5 rounded-full hover:bg-yellow-300 transition">
            Enroll Now
          </a>
        </div>

        <button onClick={() => setOpen(!open)} aria-label="Menu"
          className="md:hidden text-white text-2xl w-10 h-10 flex items-center justify-center">
          <iconify-icon icon={open ? 'solar:close-circle-linear' : 'solar:hamburger-menu-linear'}></iconify-icon>
        </button>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 bg-[#0f0f11]/95 nav-blur border-t border-white/10 ${open ? 'max-h-[500px]' : 'max-h-0'}`}>
        <div className="px-5 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <a key={l.href} href={l.href}
               className="text-slate-300 hover:text-yellow-400 py-2.5 border-b border-white/5">
              {l.label}
            </a>
          ))}
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSddmp1XfmcjuXQsfD4Wb2umA5v9BX_Fj-nuW7UkvhCNfO_uiw/viewform?usp=dialog"
             target="_blank" rel="noopener noreferrer"
             className="bg-yellow-400 text-neutral-900 text-center text-sm font-medium px-5 py-3 rounded-full mt-3">
            Enroll Now
          </a>
        </div>
      </div>
    </header>
  );
}