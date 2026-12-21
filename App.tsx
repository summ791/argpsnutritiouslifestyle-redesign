import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Courses } from './pages/Courses';
import { Onboarding } from './pages/Onboarding';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';
import { ScrollToTop } from './components/ScrollToTop';
import { supabase } from './services/supabaseClient';

function AuthRedirects() {
  const location = useLocation();
  const navigate = useNavigate();

  React.useEffect(() => {
    let isMounted = true;

    const handleSession = (isSignedIn: boolean) => {
      const currentPath = window.location.pathname;

      if (isSignedIn && currentPath === '/') {
        navigate('/courses', { replace: true });
      }

      if (!isSignedIn && (currentPath === '/profile' || currentPath === '/onboarding')) {
        navigate('/courses', { replace: true });
      }
    };

    const loadSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (!isMounted) return;
      handleSession(!!data.session);
    };

    void loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      handleSession(!!session);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [location.pathname, navigate]);

  return null;
}

function NotFound() {
  return (
    <section style={{ minHeight: '70svh' }} className="flex min-h-[70vh] flex-col items-center justify-center bg-[#0b1e14] px-5 py-20 text-center text-[#f7f0df]">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-[#e8c97a]">404 · Page not found</p>
      <h1 className="mt-5 max-w-[16ch] font-serif text-4xl leading-tight sm:text-6xl">This path needs a little <em className="text-[#e8c97a]">nourishment.</em></h1>
      <p className="mt-5 max-w-md leading-relaxed text-[#f7f0df]/85">The page you are looking for does not exist. Return home to continue your wellness journey.</p>
      <Link to="/" className="mt-8 inline-flex min-h-[52px] items-center rounded-full bg-[#c9a24b] px-7 font-extrabold text-[#1d1605]">Back to home</Link>
    </section>
  );
}

function App() {
  return (
    <Router>
      <AuthRedirects />
      <ScrollToTop />
      <div className="flex min-h-screen flex-col" style={{ minHeight: '100svh' }}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#c9a24b] focus:px-5 focus:py-3 focus:font-bold focus:text-[#1d1605]">Skip to content</a>
        <Header />
        <main id="main-content" className="flex-grow min-w-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
