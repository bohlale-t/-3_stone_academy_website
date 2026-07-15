import React, { useState, useEffect } from 'react';
import ClickSpark from '../components/ClickSpark';

/* ──────────────────────────────────────────────────────────────────────
   REUSABLE CUSTOM SVG ICON COMPONENTS
   ────────────────────────────────────────────────────────────────────── */

function LogoIcon({ className = "w-8 h-8" }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="75" rx="35" ry="15" stroke="currentColor" strokeWidth="3" />
      <ellipse cx="50" cy="75" rx="22" ry="9" stroke="currentColor" strokeWidth="2.5" />
      <ellipse cx="50" cy="75" rx="10" ry="4" stroke="currentColor" strokeWidth="2" />
      <path d="M50 75C50 50 32 30 18 38" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="62" cy="30" r="9" fill="currentColor" />
    </svg>
  );
}

function BrainIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a5 5 0 0 1 4.546 2.914A4 4 0 0 1 18 11a4.002 4.002 0 0 1-1.382 3.028A3.5 3.5 0 0 1 13 18.5V22h-2v-3.5a3.5 3.5 0 0 1-3.618-4.472A4.002 4.002 0 0 1 6 11a4 4 0 0 1 1.454-6.086A5 5 0 0 1 12 2z" />
      <path d="M12 2v6" />
      <path d="M9 8h6" />
    </svg>
  );
}

function ShieldIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function TargetIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function MenuIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function CloseIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

/* ──────────────────────────────────────────────────────────────────────
   MAIN HOME PAGE COMPONENT (Restored Name)
   ────────────────────────────────────────────────────────────────────── */

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home'); // State-based page switcher
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Minimalist pulsing logo loading screen (exactly 2 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const navigateTo = (pageId) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#efebe9] z-50">
        <div className="flex flex-col items-center animate-pulse">
          <LogoIcon className="w-20 h-20 text-[#111111]" />
          <h1 className="mt-6 text-2xl font-serif tracking-widest text-[#111111] uppercase">
            3 Stone Academy
          </h1>
          <div className="w-12 h-0.5 bg-[#ffc694] mt-3 rounded-full" />
        </div>
      </div>
    );
  }

  return (
    <ClickSpark sparkColor="#ffc694" duration={650} size={25}>
      <div className="min-h-screen flex flex-col bg-[#efebe9] text-[#111111] font-sans antialiased selection:bg-[#ffc694] selection:text-[#111111]">

        {/* HEADER / NAVIGATION BAR */}
        <header className="sticky top-0 z-40 bg-[#efebe9]/90 backdrop-blur-md border-b border-[#dddddd] transition-all duration-300">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => navigateTo('home')}
              className="flex items-center gap-3 group text-left hover:opacity-90 focus:outline-none"
            >
              <LogoIcon className="w-10 h-10 text-[#111111] transition-transform duration-300 group-hover:scale-105" />
              <div>
                <span className="block font-serif text-xl tracking-wider leading-none">3 STONE</span>
                <span className="block text-[10px] tracking-[0.25em] text-gray-600 font-bold uppercase leading-tight">ACADEMY</span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              {[
                { id: 'home', label: 'Home' },
                { id: 'approach', label: 'Our Approach' },
                { id: 'services', label: 'Services & Pricing' },
                { id: 'tutors', label: 'Become a Tutor' },
                { id: 'contact', label: 'Contact Us' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => navigateTo(link.id)}
                  className={`text-sm font-semibold tracking-wide transition-colors relative py-2 ${currentPage === link.id ? 'text-[#111111]' : 'text-gray-600 hover:text-[#111111]'
                    }`}
                >
                  {link.label}
                  {currentPage === link.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ffc694] rounded-full" />
                  )}
                </button>
              ))}
            </nav>

            {/* Desktop CTA Button */}
            <div className="hidden md:block">
              <button
                onClick={() => navigateTo('contact')}
                className="bg-[#111111] text-[#efebe9] hover:bg-[#ffc694] hover:text-[#111111] font-bold py-3 px-6 rounded-full text-sm tracking-wide transition-all duration-300 shadow-sm"
              >
                Get in Touch
              </button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#111111] focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation Drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden absolute top-20 left-0 w-full bg-[#efebe9] border-b border-[#dddddd] shadow-lg py-6 px-6 space-y-4">
              {[
                { id: 'home', label: 'Home' },
                { id: 'approach', label: 'Our Approach' },
                { id: 'services', label: 'Services & Pricing' },
                { id: 'tutors', label: 'Become a Tutor' },
                { id: 'contact', label: 'Contact Us' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => navigateTo(link.id)}
                  className={`block w-full text-left py-2 text-base font-bold tracking-wide transition-colors ${currentPage === link.id ? 'text-[#111111] border-l-4 border-[#ffc694] pl-3' : 'text-gray-600 pl-3'
                    }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-4 pl-3">
                <button
                  onClick={() => navigateTo('contact')}
                  className="w-full text-center bg-[#111111] text-[#efebe9] font-bold py-3 px-6 rounded-full text-sm tracking-wide transition-all"
                >
                  Get in Touch
                </button>
              </div>
            </div>
          )}
        </header>

        {/* DYNAMIC PAGE RENDERER */}
        <main className="flex-grow">
          {currentPage === 'home' && <HomePage navigateTo={navigateTo} />}
          {currentPage === 'approach' && <ApproachPage navigateTo={navigateTo} />}
          {currentPage === 'services' && <ServicesPage />}
          {currentPage === 'tutors' && <TutorsPage />}
          {currentPage === 'contact' && <ContactPage />}
        </main>

        {/* FOOTER */}
        <footer className="bg-[#111111] text-[#efebe9] py-16 px-6 border-t border-gray-800">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <LogoIcon className="w-10 h-10 text-[#ffc694]" />
                <div>
                  <span className="block font-serif text-xl tracking-wider text-[#efebe9]">3 STONE</span>
                  <span className="block text-[10px] tracking-[0.25em] text-gray-400 font-bold uppercase">ACADEMY</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm mt-2">
                A premium, structured STEM tutoring platform transforming High School learning in South Africa through science-backed study strategies.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold tracking-[0.2em] text-[#ffc694] uppercase mb-4">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                {[
                  { id: 'home', label: 'Home Page' },
                  { id: 'approach', label: 'Our Approach' },
                  { id: 'services', label: 'Services & Pricing' },
                  { id: 'tutors', label: 'Become a Tutor' },
                  { id: 'contact', label: 'Contact Us' }
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => navigateTo(link.id)}
                      className="text-gray-400 hover:text-[#ffc694] transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold tracking-[0.2em] text-[#ffc694] uppercase mb-4">Contact Info</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li>Phone: <a href="tel:+27617396619" className="hover:text-[#ffc694]">061 739 6619</a></li>
                <li>Email: <a href="mailto:threestoneacademy@gmail.com" className="hover:text-[#ffc694]">threestoneacademy@gmail.com</a></li>
                <li>Instagram: <a href="https://www.instagram.com/3stoneacademy/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ffc694]">@3stoneacademy</a></li>
                <li className="text-xs text-gray-500 pt-2">Registered in South Africa (Cape Town)</li>
              </ul>
            </div>
          </div>

          <div className="max-w-7xl mx-auto border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} Three Stone Academy. All rights reserved.</p>
            <p className="tracking-wide">Transparent Tutoring as a Service (TaaS)</p>
          </div>
        </footer>

      </div>
    </ClickSpark>
  );
}

/* ──────────────────────────────────────────────────────────────────────
   INTERNAL PAGE VIEW: HOME
   ────────────────────────────────────────────────────────────────────── */

function HomePage({ navigateTo }) {
  const [currentReview, setCurrentReview] = useState(0);

  const reviews = [
    {
      quote: "My Grade 11 son's physical science marks went from 58% to 79% in just one term. The progress dashboard took away all the guesswork.",
      parent: "Sarah M. (Kloof Parent)",
      focus: "Grade 11 Mathematics & Physics"
    },
    {
      quote: "The active recall quizzes changed how she studies completely. She used to memorize textbook summaries, but now she actually understands physical chemistry.",
      parent: "David K. (Constantia Parent)",
      focus: "Grade 12 CAPS Physical Sciences"
    },
    {
      quote: "Finally, a professional tutoring service that doesn't just do homework help. The matching with our tutor was a personality perfect match.",
      parent: "Noni Z. (Rondebosch Parent)",
      focus: "Grade 10 IEB Mathematics"
    }
  ];

  return (
    <>
      {/* SECTION 1: HERO */}
      <section className="bg-[#efebe9] py-24 md:py-36 px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-300 bg-white/40 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#ffc694]" />
            <span className="text-[10px] tracking-[0.3em] font-bold text-gray-600 uppercase">
              Online Premium Tutoring
            </span>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight text-[#111111] leading-[1.05]">
            Progress You <br />
            <span className="underline decoration-[#ffc694] decoration-wavy decoration-2">Can See</span>
          </h1>

          <p className="mt-8 text-lg md:text-2xl text-gray-700 max-w-3xl mx-auto font-light leading-relaxed">
            Highly structured online-based tutoring utilizing cognitive science and active recall methodologies. We guide high school learners to master conceptual foundations, not just memorize answers.
          </p>

          <p className="mt-4 text-xs tracking-[0.4em] font-bold text-gray-500 uppercase">
            Structured — Science-Backed — Fully Transparent
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigateTo('services')}
              className="bg-[#111111] text-[#efebe9] hover:bg-[#ffc694] hover:text-[#111111] px-10 py-4 rounded-full text-base font-bold tracking-wide transition-all duration-300 transform hover:scale-[1.02] shadow-sm w-full sm:w-auto"
            >
              Explore Pricing & Packages
            </button>
            <button
              onClick={() => navigateTo('approach')}
              className="border-2 border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-[#efebe9] px-10 py-4 rounded-full text-base font-bold tracking-wide transition-all duration-300 w-full sm:w-auto"
            >
              See Our Approach
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT MAKES US DIFFERENT */}
      <section className="bg-[#dddddd] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.25em] text-gray-600 uppercase block mb-3">
              Redefining Tutoring
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#111111]">
              What Makes Us Different
            </h2>
            <div className="w-16 h-1 bg-[#ffc694] mx-auto mt-4" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#efebe9] p-10 rounded-2xl border border-gray-300/40 hover:shadow-xl transition-all duration-500">
              <div className="w-12 h-12 bg-[#ffc694]/10 rounded-xl flex items-center justify-center text-[#111111] mb-6">
                <BrainIcon className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Active Memory Retrieval</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Most tutors passively re-explain concepts. We use continuous active recall, forcing students to actively retrieve knowledge to build deep neurological pathways.
              </p>
            </div>

            <div className="bg-[#efebe9] p-10 rounded-2xl border border-gray-300/40 hover:shadow-xl transition-all duration-500">
              <div className="w-12 h-12 bg-[#ffc694]/10 rounded-xl flex items-center justify-center text-[#111111] mb-6">
                <TargetIcon className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Daily Recall Quizzes</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Our low-stakes diagnostic quizzes help learners identify exact cognitive blind spots. This ensures we correct misunderstandings before exams arrive.
              </p>
            </div>

            <div className="bg-[#efebe9] p-10 rounded-2xl border border-gray-300/40 hover:shadow-xl transition-all duration-500">
              <div className="w-12 h-12 bg-[#ffc694]/10 rounded-xl flex items-center justify-center text-[#111111] mb-6">
                <ShieldIcon className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Complete Transparency</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Parents shouldn't be left in the dark. We offer customized dashboards with comprehensive lesson-by-lesson performance metrics and qualitative breakdowns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SUBJECTS WE COVER */}
      <section className="bg-[#efebe9] py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.25em] text-gray-600 uppercase block mb-3">
              Curriculum Mastery
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#111111]">
              Subjects & Curricula We Cover
            </h2>
            <div className="w-16 h-1 bg-[#ffc694] mx-auto mt-4" />
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 shadow-sm grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#111111] mb-4">Focusing on STEM Foundations</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                We specialize in Grade 8 to 12 STEM subjects—specifically Mathematics and Physical Sciences—ensuring students survive and thrive in high-stakes environments. Our tutors are extensively trained to align strictly with:
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-sm font-semibold text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-[#ffc694]" /> CAPS (National Senior Certificate)
                </li>
                <li className="flex items-center gap-3 text-sm font-semibold text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-[#ffc694]" /> IEB (Independent Examinations Board)
                </li>
                <li className="flex items-center gap-3 text-sm font-semibold text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-[#ffc694]" /> Cambridge Curricula (IGCSE, AS & A-Levels)
                </li>
              </ul>
            </div>
            <div className="bg-[#dddddd]/40 p-8 rounded-2xl flex flex-col justify-center text-center">
              <span className="text-[#ffc694] text-6xl font-black mb-2">94%</span>
              <p className="text-sm font-bold tracking-wide uppercase text-gray-600">Average Student Improvement Rate</p>
              <p className="text-xs text-gray-500 mt-2">Calculated across 500+ students tracked inside our structured revision pipeline.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR FOUNDERS */}
      <section className="bg-[#dddddd] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.25em] text-gray-600 uppercase block mb-3">
              Leadership & Vision
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#111111]">
              Our Founders
            </h2>
            <p className="text-gray-600 mt-2 text-sm">Three co-founders with specialized academic and system backgrounds.</p>
            <div className="w-16 h-1 bg-[#ffc694] mx-auto mt-4" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#efebe9] p-8 rounded-2xl border border-gray-300 text-center">
              <div className="w-24 h-24 rounded-full bg-gray-400 mx-auto mb-6 flex items-center justify-center font-serif text-2xl font-bold text-[#efebe9]">
                JM
              </div>
              <h3 className="font-serif text-xl font-bold text-[#111111]">Jesse Mac Donald</h3>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mt-1 mb-4">
                Systems & Data Science
              </p>
              <p className="text-gray-600 text-xs leading-relaxed">
                Oversees technological implementations, analytical platform development, and programmatic learner progress-tracking architectures.
              </p>
            </div>

            <div className="bg-[#efebe9] p-8 rounded-2xl border border-gray-300 text-center">
              <div className="w-24 h-24 rounded-full bg-gray-400 mx-auto mb-6 flex items-center justify-center font-serif text-2xl font-bold text-[#efebe9]">
                OO
              </div>
              <h3 className="font-serif text-xl font-bold text-[#111111]">Oke Odiley</h3>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mt-1 mb-4">
                Operations
              </p>
              <p className="text-gray-600 text-xs leading-relaxed">
                Drives operations, coordinating tutor networks, compliance, scheduling workflows, and South African market integration.
              </p>
            </div>

            <div className="bg-[#efebe9] p-8 rounded-2xl border border-gray-300 text-center">
              <div className="w-24 h-24 rounded-full bg-gray-400 mx-auto mb-6 flex items-center justify-center font-serif text-2xl font-bold text-[#efebe9]">
                BT
              </div>
              <h3 className="font-serif text-xl font-bold text-[#111111]">Bohlale Thulare</h3>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mt-1 mb-4">
                Learner Engagement
              </p>
              <p className="text-gray-600 text-xs leading-relaxed">
                Formulates learning materials, education strategies, and personality matching schemas to support overall student confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: REVIEWS TESTIMONIAL SLIDER */}
      <section className="bg-[#efebe9] py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-[0.25em] text-gray-600 uppercase block mb-3">
              Testimonials
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#111111]">
              Trusted By South African Parents
            </h2>
            <div className="w-16 h-1 bg-[#ffc694] mx-auto mt-4" />
          </div>

          <div className="bg-white rounded-3xl p-10 md:p-16 border border-gray-200 shadow-sm text-center relative">
            <span className="text-[#ffc694]/30 text-8xl font-serif absolute top-4 left-6 pointer-events-none select-none">“</span>

            <p className="text-lg md:text-xl text-gray-700 italic font-light leading-relaxed relative z-10 mb-6">
              {reviews[currentReview].quote}
            </p>

            <p className="text-sm font-bold tracking-wide text-[#111111]">
              {reviews[currentReview].parent}
            </p>
            <p className="text-xs text-gray-500">
              {reviews[currentReview].focus}
            </p>

            <div className="flex justify-center gap-2.5 mt-8">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReview(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${currentReview === index ? 'bg-[#ffc694] scale-125' : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: GET IN TOUCH FOOTER LEAD FORM */}
      <section className="bg-[#dddddd] py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-[0.25em] text-gray-600 uppercase block mb-3">
              Start Today
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#111111]">
              Book an Initial Assessment
            </h2>
            <p className="text-gray-600 text-sm mt-3">
              Fill out the form below, and we will get back to you within 24 hours to schedule an onboarding consultation.
            </p>
            <div className="w-16 h-1 bg-[#ffc694] mx-auto mt-4" />
          </div>

          <LeadForm />
        </div>
      </section>
    </>
  );
}

/* ──────────────────────────────────────────────────────────────────────
   INTERNAL PAGE VIEW: APPROACH
   ────────────────────────────────────────────────────────────────────── */

function ApproachPage({ navigateTo }) {
  return (
    <div className="bg-[#efebe9] py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <span className="text-xs font-bold tracking-[0.25em] text-gray-600 uppercase block mb-2 text-center">
          Cognitive Science In Practice
        </span>
        <h1 className="font-serif text-4xl md:text-6xl text-center text-[#111111] mb-6">
          Our Educational Philosophy
        </h1>
        <p className="text-lg text-gray-700 font-light leading-relaxed text-center max-w-2xl mx-auto mb-16">
          Most agencies treat tutoring as a series of ad-hoc homework help sessions. We focus on building persistent, self-correcting neural loops.
        </p>

        <div className="space-y-12">
          <div className="bg-white p-10 rounded-2xl border border-gray-200">
            <h3 className="font-serif text-2xl font-bold mb-4">1. Adaptive Tutor-Student Matching</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              We leverage an onboarding matching framework based on both qualitative variables (learning style compatibility, personality metrics, specific conceptual gaps) and availability. This ensures a synergistic relationship from session one.
            </p>
          </div>

          <div className="bg-[#dddddd]/40 p-10 rounded-2xl border border-gray-300/40">
            <h3 className="font-serif text-2xl font-bold mb-4">2. The Feedback Loop Concept</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Every single session starts with a 5-minute active recall retrieval quiz covering preceding materials. When retrieval is difficult, it triggers memory crystallization. We don't wait for test grades to reveal errors—we catch them immediately.
            </p>
          </div>

          <div className="bg-white p-10 rounded-2xl border border-gray-200">
            <h3 className="font-serif text-2xl font-bold mb-4">3. High Parent Visibility & Transparency</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              We compile lesson tracking records following every instruction block. Parents can view performance over time, and see detailed breakdowns of their child's conceptual progression.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center bg-[#ffc694]/20 p-8 rounded-3xl border border-[#ffc694]">
          <h4 className="font-serif text-xl font-bold mb-3">Ready to experience transparent learning?</h4>
          <button
            onClick={() => navigateTo('contact')}
            className="bg-[#111111] text-[#efebe9] hover:bg-white hover:text-[#111111] font-bold py-3.5 px-8 rounded-full text-sm tracking-wide transition-all"
          >
            Schedule Assessment
          </button>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────
   INTERNAL PAGE VIEW: SERVICES
   ────────────────────────────────────────────────────────────────────── */

function ServicesPage() {
  return (
    <div className="bg-[#dddddd] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-[0.25em] text-gray-600 uppercase block mb-3">
            Structured Packaging
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-[#111111]">
            Tutoring Packages & Rates
          </h1>
          <p className="text-gray-600 mt-2 text-sm">
            Professional learning structures tailored around your family's scheduling and academic needs.
          </p>
          <div className="w-16 h-1 bg-[#ffc694] mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          <div className="bg-[#efebe9] p-10 rounded-3xl border border-gray-300 flex flex-col justify-between">
            <div>
              <span className="text-[10px] tracking-[0.2em] font-bold text-gray-500 uppercase block mb-1">Individual Attention</span>
              <h3 className="font-serif text-2xl font-bold mb-4">One-on-One Lessons</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Highly personalized sessions fully aligned with the learner's academic timeline, gaps, and specific curriculum requirements.
              </p>
            </div>
            <div>
              <div className="border-t border-gray-300 pt-6 mt-6">
                <span className="block text-gray-500 text-xs">Standard Rate</span>
                <span className="text-4xl font-serif font-black text-[#111111]">R350</span>
                <span className="text-gray-600 text-xs font-bold"> / hour</span>
              </div>
            </div>
          </div>

          <div className="bg-[#efebe9] p-10 rounded-3xl border-2 border-[#ffc694] flex flex-col justify-between relative shadow-lg">
            <div className="absolute top-0 right-10 -translate-y-1/2 bg-[#ffc694] text-[#111111] font-bold text-[10px] tracking-wider uppercase py-1 px-3.5 rounded-full">
              Most Popular
            </div>
            <div>
              <span className="text-[10px] tracking-[0.2em] font-bold text-gray-500 uppercase block mb-1">Collaborative Learning</span>
              <h3 className="font-serif text-2xl font-bold mb-4">Group Lessons</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Small-group classes where students with shared curriculum goals collaborate, improving active engagement while maintaining cost effectiveness.
              </p>
            </div>
            <div>
              <div className="border-t border-gray-300 pt-6 mt-6">
                <span className="block text-gray-500 text-xs">Dynamic Rate</span>
                <span className="text-4xl font-serif font-black text-[#111111]">R200 - R280</span>
                <span className="text-gray-600 text-xs font-bold"> / hour per learner</span>
              </div>
            </div>
          </div>

          <div className="bg-[#efebe9] p-10 rounded-3xl border border-gray-300 flex flex-col justify-between">
            <div>
              <span className="text-[10px] tracking-[0.2em] font-bold text-gray-500 uppercase block mb-1">Intensive Focus</span>
              <h3 className="font-serif text-2xl font-bold mb-4">Exam Prep Workshops</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Intense topic-level revision camps targeting complex segments like Newtonian Mechanics, Analytical Geometry, or Calculus.
              </p>
            </div>
            <div>
              <div className="border-t border-gray-300 pt-6 mt-6">
                <span className="block text-gray-500 text-xs">Workshop Rate</span>
                <span className="text-4xl font-serif font-black text-[#111111]">R500</span>
                <span className="text-gray-600 text-xs font-bold"> / session</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-gray-200 text-center mt-12 max-w-3xl mx-auto">
          <h4 className="font-serif text-lg font-bold text-[#111111]">Interested in Multi-Session Bundle Deals?</h4>
          <p className="text-gray-500 text-xs mt-1">
            We provide reduced package percentages for parents scheduling ongoing consistent sessions across full semesters or terms. Inquire during your assessment consultation.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────
   INTERNAL PAGE VIEW: BECOME A TUTOR
   ────────────────────────────────────────────────────────────────────── */

function TutorsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', subjects: '', bio: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#efebe9] py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-[0.25em] text-gray-600 uppercase block mb-3">
            Join Our Team
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-[#111111]">
            Become a Tutor
          </h1>
          <p className="text-gray-600 text-sm mt-3 max-w-xl mx-auto">
            We are always looking for passionate, high-achieving university students or professionals specialized in high-school STEM subjects.
          </p>
          <div className="w-16 h-1 bg-[#ffc694] mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">Why Teach With Us?</h3>
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-[#ffc694] mt-1.5" />
                <span><strong>Structured Onboarding & Workflows:</strong> Receive high-quality lesson templates, checklists, and tracking resources.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-[#ffc694] mt-1.5" />
                <span><strong>Professional Exposure:</strong> Enhance your personal data science, tutoring, and engineering methodologies within our structured system.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-[#ffc694] mt-1.5" />
                <span><strong>Premium Rates:</strong> Earn competitive hourly tutoring revenues aligned directly with student success metrics.</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-200">
            {submitted ? (
              <div className="text-center py-10">
                <span className="text-[#ffc694] text-5xl">✓</span>
                <h4 className="font-serif text-xl font-bold mt-4">Application Submitted!</h4>
                <p className="text-gray-500 text-xs mt-2">
                  We review incoming academic applications weekly and will email you with information regarding candidate screening.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h4 className="font-serif text-lg font-bold text-[#111111] mb-2">Apply Online</h4>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#efebe9] border border-gray-300 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-[#ffc694] focus:outline-none"
                    placeholder="e.g. Liam Smith"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#efebe9] border border-gray-300 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-[#ffc694] focus:outline-none"
                    placeholder="liam@domain.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Phone Number</label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#efebe9] border border-gray-300 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-[#ffc694] focus:outline-none"
                    placeholder="061 739 6619"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">STEM Expertise</label>
                  <input
                    type="text"
                    required
                    value={formData.subjects}
                    onChange={(e) => setFormData({ ...formData, subjects: e.target.value })}
                    className="w-full bg-[#efebe9] border border-gray-300 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-[#ffc694] focus:outline-none"
                    placeholder="e.g. High School Mathematics, AP Physics"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#111111] text-[#efebe9] hover:bg-[#ffc694] hover:text-[#111111] font-bold py-3 rounded-lg text-xs tracking-wider transition-colors uppercase"
                >
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────
   INTERNAL PAGE VIEW: CONTACT
   ────────────────────────────────────────────────────────────────────── */

function ContactPage() {
  const whatsappUrl = "https://wa.me/27617396619";

  return (
    <div className="bg-[#dddddd] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-[0.25em] text-gray-600 uppercase block mb-3">
            Get in Touch
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-[#111111]">
            Contact Us
          </h1>
          <p className="text-gray-600 mt-2 text-sm">
            We operate online across South Africa, with our co-founding operational infrastructure physically based in Cape Town.
          </p>
          <div className="w-16 h-1 bg-[#ffc694] mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-stretch">
          <div className="bg-[#efebe9] p-10 rounded-3xl border border-gray-300 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-6">Support & Information</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-8">
                Have specific questions regarding our active-recall tutoring techniques, or curious about setting up custom multi-session bundle plans? Our administrative desk is available daily.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white border rounded-full flex items-center justify-center font-bold text-[#111111]">☏</div>
                  <div>
                    <span className="block text-xs font-bold text-gray-500 uppercase">Call / WhatsApp</span>
                    <a href="tel:+27617396619" className="text-sm font-semibold hover:text-[#ffc694]">061 739 6619</a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white border rounded-full flex items-center justify-center font-bold text-[#111111]">✉</div>
                  <div>
                    <span className="block text-xs font-bold text-gray-500 uppercase">Email</span>
                    <a href="mailto:threestoneacademy@gmail.com" className="text-sm font-semibold hover:text-[#ffc694]">threestoneacademy@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white border rounded-full flex items-center justify-center font-bold text-[#111111]">📸</div>
                  <div>
                    <span className="block text-xs font-bold text-gray-500 uppercase">Instagram</span>
                    <a href="https://www.instagram.com/3stoneacademy/" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold hover:text-[#ffc694]">@3stoneacademy</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-gray-300">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center block bg-[#25D366] text-white hover:opacity-90 font-bold py-4 rounded-full text-sm tracking-wide transition-all shadow-sm"
              >
                Chat Instantly on WhatsApp
              </a>
            </div>
          </div>

          <div className="bg-[#efebe9] p-10 rounded-3xl border border-gray-300">
            <h3 className="font-serif text-2xl font-bold mb-6">Send Us a Direct Message</h3>
            <LeadForm />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────
   REUSABLE FORM COMPONENT
   ────────────────────────────────────────────────────────────────────── */

function LeadForm() {
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    parentName: '', email: '', phone: '', studentGrade: '', curriculum: 'caps'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <>
      {success ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
          <span className="text-[#ffc694] text-6xl">✓</span>
          <h4 className="font-serif text-2xl font-bold mt-4">Thank You!</h4>
          <p className="text-gray-500 text-sm mt-2 max-w-sm mx-auto">
            Your onboarding assessment inquiry has been submitted. One of our co-founders will reach out directly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 bg-white p-8 md:p-10 rounded-2xl border border-gray-200 shadow-sm">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Your Name</label>
              <input
                type="text"
                required
                value={formData.parentName}
                onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                placeholder="e.g. Sarah Peterson"
                className="w-full bg-[#efebe9] border border-gray-300 rounded-lg p-3 text-sm focus:ring-1 focus:ring-[#ffc694] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Phone Number</label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. 061 739 6619"
                className="w-full bg-[#efebe9] border border-gray-300 rounded-lg p-3 text-sm focus:ring-1 focus:ring-[#ffc694] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email Address</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="e.g. sarah@gmail.com"
              className="w-full bg-[#efebe9] border border-gray-300 rounded-lg p-3 text-sm focus:ring-1 focus:ring-[#ffc694] focus:outline-none"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Student Grade</label>
              <input
                type="text"
                required
                value={formData.studentGrade}
                onChange={(e) => setFormData({ ...formData, studentGrade: e.target.value })}
                placeholder="Grade 10, 11, or 12"
                className="w-full bg-[#efebe9] border border-gray-300 rounded-lg p-3 text-sm focus:ring-1 focus:ring-[#ffc694] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Curriculum Track</label>
              <select
                value={formData.curriculum}
                onChange={(e) => setFormData({ ...formData, curriculum: e.target.value })}
                className="w-full bg-[#efebe9] border border-gray-300 rounded-lg p-3 text-sm focus:ring-1 focus:ring-[#ffc694] focus:outline-none"
              >
                <option value="caps">CAPS (NSC)</option>
                <option value="ieb">IEB</option>
                <option value="cambridge">Cambridge (IGCSE/A-Level)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#111111] text-[#efebe9] hover:bg-[#ffc694] hover:text-[#111111] font-bold py-4 rounded-full text-xs tracking-wider transition-colors uppercase"
          >
            Submit Inquiry
          </button>
        </form>
      )}
    </>
  );
}