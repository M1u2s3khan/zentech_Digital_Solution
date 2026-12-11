import { useEffect, useState } from 'react';
import Navbar from './component/Navbar';
import Footer from './component/Footer';
import FloatingButtons from './component/FloatingButtons';
import Home from './component/pages/Home';
import CourseDetail from './component/pages/CourseDetail';
import Courses from './component/pages/Courses';
import Services from './component/pages/Services';
import ServiceDetail from './component/pages/ServiceDetail';

function parseHash() {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === '/') return { page: 'home' };
  if (hash.startsWith('/')) {
    const parts = hash.slice(1).split('/').filter(Boolean);
    if (parts[0] === 'courses') return { page: 'courses', slug: parts[1] || null };
    if (parts[0] === 'services') return { page: 'services', slug: parts[1] || null };
    return { page: 'home' };
  }
  // legacy anchor like #features, #contact
  return { page: 'home', anchor: hash };
}

export default function App() {
  const [route, setRoute] = useState(parseHash());

  useEffect(() => {
    const onHash = () => {
      const next = parseHash();
      setRoute(next);
      if (next.anchor) {
        // Scroll to anchor after render
        setTimeout(() => {
          const el = document.getElementById(next.anchor);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHash);
    if (route.anchor) {
      setTimeout(() => {
        const el = document.getElementById(route.anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
    return () => window.removeEventListener('hashchange', onHash);
  }, [route.anchor]);

  let content;
  if (route.page === 'courses') {
    content = route.slug ? <CourseDetail slug={route.slug} /> : <Courses />;
  } else if (route.page === 'services') {
    content = route.slug ? <ServiceDetail slug={route.slug} /> : <Services />;
  } else {
    content = <Home />;
  }

  return (
    <div className="bg-[#0f0f11] min-h-screen">
      <Navbar route={route} />
      <main>{content}</main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}