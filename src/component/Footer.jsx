// src/components/Footer.jsx
import { PHONE, EMAIL } from './data/data';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 sm:py-16">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">

        {/* 5 columns: Brand + Programs + Services + Company + Support */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-10 mb-10 sm:mb-12">

          {/* ============ BRAND ============ */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#/" className="flex items-center gap-2 mb-4" aria-label="ZenTech Digital Solution Home">
              <div className="w-9 h-9 bg-yellow-400 rounded-lg flex items-center justify-center">
                <iconify-icon icon="solar:code-bold" className="text-neutral-900 text-xl"></iconify-icon>
              </div>
              <span className="font-dm-sans font-semibold text-lg sm:text-xl tracking-tight text-white">
                ZenTech Digital Solution
              </span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              ZenTech Digital Solution provides IT courses, web development training,
              data analytics, AI tools training in Noida and Delhi NCR.
            </p>
            <div className="mt-1 mb-3 flex items-center gap-2 text-slate-400">
              <iconify-icon icon="solar:map-point-linear" className="text-yellow-400"></iconify-icon>
              <span className="text-sm">Noida, Uttar Pradesh, India</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a href="https://www.linkedin.com/company/mlearningpoint" rel="noopener noreferrer" target="_blank" aria-label="LinkedIn"
                 className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-slate-400 hover:text-yellow-400 hover:border-yellow-400/30 transition">
                <iconify-icon icon="simple-icons:linkedin" className="text-lg"></iconify-icon>
              </a>
              <a href="https://twitter.com/mlearningpoint" rel="noopener noreferrer" target="_blank" aria-label="Twitter"
                 className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-slate-400 hover:text-yellow-400 hover:border-yellow-400/30 transition">
                <iconify-icon icon="simple-icons:twitter" className="text-lg"></iconify-icon>
              </a>
              <a href="https://www.youtube.com/@mlearningpoint" rel="noopener noreferrer" target="_blank" aria-label="YouTube"
                 className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-slate-400 hover:text-yellow-400 hover:border-yellow-400/30 transition">
                <iconify-icon icon="simple-icons:youtube" className="text-lg"></iconify-icon>
              </a>
              <a href="https://www.instagram.com/mlearningpoint" rel="noopener noreferrer" target="_blank" aria-label="Instagram"
                 className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-slate-400 hover:text-yellow-400 hover:border-yellow-400/30 transition">
                <iconify-icon icon="simple-icons:instagram" className="text-lg"></iconify-icon>
              </a>
            </div>
          </div>

          {/* ============ PROGRAMS ============ */}
          <div>
            <h4 className="font-medium text-white mb-4">Programs</h4>
            <ul className="space-y-3">
              <li>
                <a href="#/courses" className="footer-link text-slate-400 text-sm">All Courses</a>
              </li>
              <li>
                <a href="#/courses/full-stack-development" className="footer-link text-slate-400 text-sm">
                  Full Stack Web Development
                </a>
              </li>
              <li>
                <a href="#/courses/web-development" className="footer-link text-slate-400 text-sm">
                  Web Development
                </a>
              </li>
              <li>
                <a href="#/courses/react-development" className="footer-link text-slate-400 text-sm">
                  React JS
                </a>
              </li>
              <li>
                <a href="#/courses/data-science" className="footer-link text-slate-400 text-sm">
                  Data Science
                </a>
              </li>
              <li>
                <a href="#/courses/ai-machine-learning" className="footer-link text-slate-400 text-sm">
                  AI &amp; ML
                </a>
              </li>
              <li>
                <a href="#/courses/advance-excel" className="footer-link text-slate-400 text-sm">
                  Advance Excel
                </a>
              </li>
            </ul>
          </div>

          {/* ============ SERVICES (NEW) ============ */}
          <div>
            <h4 className="font-medium text-white mb-4">Services</h4>
            <ul className="space-y-3">
              <li>
                <a href="#/services/web-development" className="footer-link text-slate-400 text-sm">
                  Web Development
                </a>
              </li>
              <li>
                <a href="#/services/software-development" className="footer-link text-slate-400 text-sm">
                  Software Development
                </a>
              </li>
              <li>
                <a href="#/services/digital-marketing" className="footer-link text-slate-400 text-sm">
                  Digital Marketing
                </a>
              </li>
              <li>
                <a href="#/services/google-ads" className="footer-link text-slate-400 text-sm">
                  Google Ads
                </a>
              </li>
              <li>
                <a href="#/services/social-media-marketing" className="footer-link text-slate-400 text-sm">
                  Social Media Marketing
                </a>
              </li>
              <li>
                <a href="#/services/seo" className="footer-link text-slate-400 text-sm">
                  SEO Services
                </a>
              </li>
              <li>
                <a href="#/services/social-media-handling" className="footer-link text-slate-400 text-sm">
                  Social Media Handling
                </a>
              </li>
            </ul>
          </div>

          {/* ============ COMPANY ============ */}
          <div>
            <h4 className="font-medium text-white mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <a href="#features" className="footer-link text-slate-400 text-sm">About Us</a>
              </li>
              <li>
                <a href="#testimonials" className="footer-link text-slate-400 text-sm">Instructors</a>
              </li>
              <li>
                <a href="#pricing" className="footer-link text-slate-400 text-sm">Hiring Partners</a>
              </li>
              <li>
                <a href="#faq" className="footer-link text-slate-400 text-sm">Blog</a>
              </li>
              <li>
                <a href="#contact" className="footer-link text-slate-400 text-sm">Careers</a>
              </li>
            </ul>
          </div>

          {/* ============ SUPPORT ============ */}
          <div>
            <h4 className="font-medium text-white mb-4">Support</h4>
            <ul className="space-y-3">
              <li>
                <a href="#contact" className="footer-link text-slate-400 text-sm">Contact Us</a>
              </li>
              <li>
                <a href="#faq" className="footer-link text-slate-400 text-sm">FAQs</a>
              </li>
              <li>
                <a href="#contact" className="footer-link text-slate-400 text-sm">Privacy Policy</a>
              </li>
              <li>
                <a href="#contact" className="footer-link text-slate-400 text-sm">Terms of Service</a>
              </li>
              <li>
                <a href="#contact" className="footer-link text-slate-400 text-sm">Refund Policy</a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-2 text-slate-400">
              <iconify-icon icon="solar:phone-calling-linear" className="text-yellow-400"></iconify-icon>
              <a href={`tel:${PHONE}`} className="text-sm hover:text-yellow-400 transition">
                {PHONE}
              </a>
            </div>
            <div className="mt-2 flex items-center gap-2 text-slate-400">
              <iconify-icon icon="solar:letter-linear" className="text-yellow-400"></iconify-icon>
              <a href={`mailto:${EMAIL}`} className="text-sm hover:text-yellow-400 transition break-all">
                {EMAIL}
              </a>
            </div>
          </div>

        </div>

        {/* ============ BOTTOM BAR ============ */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()}  2026 ZenTech Digital Solution·Noida Sector 62A.
          </p>
          <p className="text-slate-500 text-sm">
             Registered in Government of India, Registered number UP-29-0273267. Registered office: Khoda Colony Sector 62A Noida, Ghaziabad, Uttar Pradesh
          </p>
          <p className="text-slate-500 text-xs">
            Made with{" "}
            <iconify-icon icon="solar:heart-bold" className="text-yellow-400 align-middle"></iconify-icon>{" "}
            in India
          </p>
        </div>
      </div>
    </footer>
  );
}