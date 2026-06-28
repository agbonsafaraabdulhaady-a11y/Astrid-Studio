import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import InteractiveCalculator from './components/InteractiveCalculator';
import FAQAccordion from './components/FAQAccordion';
import ContactForm from './components/ContactForm';
import PageLoader from './components/PageLoader';
import { ProjectType } from './types';
import { SERVICES, TESTIMONIALS, FAQS } from './data';
import { 
  ArrowRight, 
  Sparkles, 
  Check, 
  Award, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight, 
  Star,
  Quote,
  MessageSquare,
  Globe,
  Smartphone,
  Layers,
  Cpu,
  ShoppingBag,
  ExternalLink,
  Lock,
  MessageCircle,
  Palette,
  Search,
  Database,
  CheckSquare,
  PenTool,
  Zap,
  TrendingUp
} from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [lockedQuote, setLockedQuote] = useState<string>('');
  const [activePreset, setActivePreset] = useState<ProjectType | null>(null);
  const [visitorStats, setVisitorStats] = useState({
    views: 342,
    visits: 128,
    orders: 14
  });
  const [lastUpdated, setLastUpdated] = useState<'views' | 'visits' | 'orders' | null>(null);
  const [isTrackerHovered, setIsTrackerHovered] = useState(false);
  const [isTrackerClicked, setIsTrackerClicked] = useState(false);

  // Simulated initialization timer for perceived performance improvement (spinning loader)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  // Load and check 24h renewal on mount
  useEffect(() => {
    const BASE_STATS = { views: 342, visits: 128, orders: 14 };
    const now = Date.now();
    const storedTime = localStorage.getItem('astrid_tracker_time');
    const storedStats = localStorage.getItem('astrid_tracker_stats');

    let currentStats = BASE_STATS;

    if (storedTime && storedStats) {
      const elapsed = now - parseInt(storedTime, 10);
      if (elapsed < 24 * 60 * 60 * 1000) {
        try {
          currentStats = JSON.parse(storedStats);
        } catch (e) {
          currentStats = BASE_STATS;
        }
      } else {
        localStorage.setItem('astrid_tracker_time', now.toString());
        localStorage.setItem('astrid_tracker_stats', JSON.stringify(BASE_STATS));
      }
    } else {
      localStorage.setItem('astrid_tracker_time', now.toString());
      localStorage.setItem('astrid_tracker_stats', JSON.stringify(BASE_STATS));
    }

    setVisitorStats(currentStats);
  }, []);

  // Dynamic ticking counter to simulate high-converting activity + persist changes
  useEffect(() => {
    const interval = setInterval(() => {
      setVisitorStats(prev => {
        const rand = Math.random();
        let newStats = { ...prev };
        if (rand < 0.45) {
          setLastUpdated('views');
          setTimeout(() => setLastUpdated(null), 1200);
          newStats.views = prev.views + Math.floor(Math.random() * 2) + 1;
        } else if (rand < 0.7) {
          setLastUpdated('visits');
          setTimeout(() => setLastUpdated(null), 1200);
          newStats.visits = prev.visits + 1;
        } else if (rand < 0.8) {
          setLastUpdated('orders');
          setTimeout(() => setLastUpdated(null), 1200);
          newStats.orders = prev.orders + 1;
        }
        localStorage.setItem('astrid_tracker_stats', JSON.stringify(newStats));
        return newStats;
      });
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleQuoteLocked = (summary: string) => {
    setLockedQuote(summary);
    // Smooth scroll down to the Contact Form automatically to complete the conversion loop
    scrollToSection('consultation-form-section');
  };

  const selectServicePreset = (id: ProjectType) => {
    setActivePreset(id);
    scrollToSection('calculator-section');
  };

  // Helper to get service icon in App
  const getServiceIcon = (id: ProjectType) => {
    switch (id) {
      case 'graphics':
        return <Palette className="w-6 h-6" />;
      case 'website':
        return <Globe className="w-6 h-6" />;
      case 'branding':
        return <Award className="w-6 h-6" />;
      case 'marketing':
        return <TrendingUp className="w-6 h-6" />;
      case 'seo':
        return <Search className="w-6 h-6" />;
      case 'content_mgmt':
        return <Database className="w-6 h-6" />;
      case 'editing':
        return <CheckSquare className="w-6 h-6" />;
      case 'writing':
        return <PenTool className="w-6 h-6" />;
      case 'solutions':
        return <Cpu className="w-6 h-6" />;
      case 'freelancing':
        return <Zap className="w-6 h-6" />;
      case 'social_media':
        return <MessageSquare className="w-6 h-6" />;
      default:
        return <Globe className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#071426] selection:bg-[#00CFFF] selection:text-[#071426] font-sans antialiased relative">
      <AnimatePresence>
        {isLoading && <PageLoader />}
      </AnimatePresence>
      
      <AnimatePresence mode="wait">
        {!isLoading && (
          <motion.div
            key="main-app-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* STICKY HEADER */}
            <Header 
              onScrollToCalculator={() => scrollToSection('calculator-section')}
              onScrollToContact={() => scrollToSection('consultation-form-section')}
              onScrollToServices={() => scrollToSection('solutions-section')}
              onScrollToTestimonials={() => scrollToSection('testimonials-section')}
              onScrollToFAQ={() => scrollToSection('faq-section-block')}
            />

            {/* Background Ambient Spotlights (glowing cyan spotlights to reflect visual guidelines) */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#00CFFF]/5 rounded-full blur-[120px] pointer-events-none z-0" />
            <div className="absolute top-[800px] right-10 w-[600px] h-[600px] bg-[#7DE3FF]/3 rounded-full blur-[150px] pointer-events-none z-0" />
            <div className="absolute bottom-[400px] left-10 w-[500px] h-[500px] bg-[#00CFFF]/4 rounded-full blur-[120px] pointer-events-none z-0" />

            {/* HERO SECTION */}
            <header className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-6 overflow-hidden z-10" id="home">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Presentation */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top Badge: Verified Credentials */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#071426]/5 border border-[#071426]/10 text-xs text-[#071426] font-mono tracking-wider shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#00CFFF] animate-pulse" />
              Verified Digital Partner
            </motion.div>

            {/* H1 Value Proposition */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="font-display font-semibold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#071426] leading-[1.1]"
            >
              Astrid Studio high-quality solutions <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00CFFF] to-[#7DE3FF]">designed around you.</span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="text-[#071426]/85 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl font-light"
            >
              We engineer Astrid Studio digital platforms, e-commerce storefronts, and automated workflows. Build your digital future with exceptional reliability, transparent pricing, and rapid turnaround times—anchored right here in <strong className="text-[#071426] font-medium">Ibadan, Oyo State, Nigeria</strong>.
            </motion.p>

            {/* Bullet Trust indicators */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-[#071426]/80 pt-2 font-normal"
            >
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00CFFF] shrink-0" />
                <span>Astrid Studio Hand-Crafted Code (No generic templates)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00CFFF] shrink-0" />
                <span>Under 14 Days Standard Turnaround</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00CFFF] shrink-0" />
                <span>Transparent WhatsApp & Live Consulting</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00CFFF] shrink-0" />
                <span>Paystack & Flutterwave Payment Specialists</span>
              </div>
            </motion.div>

             {/* Conversion Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                onClick={() => scrollToSection('calculator-section')}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00CFFF] to-[#7DE3FF] text-[#071426] font-medium text-sm hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#00CFFF]/5 group"
              >
                Launch Price Calculator
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('consultation-form-section')}
                className="px-8 py-4 rounded-xl border border-[#071426]/15 hover:border-[#071426]/30 bg-white text-[#071426] hover:bg-[#071426]/05 text-sm font-medium transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Schedule Free Session
              </button>
            </motion.div>

            {/* Client logos / Trust stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
              className="pt-8 border-t border-[#071426]/10 grid grid-cols-3 gap-4 max-w-lg"
            >
              <div>
                <span className="block text-2xl font-display font-semibold text-[#00CFFF]">100%</span>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-[#071426]/50">Project Success Score</span>
              </div>
              <div>
                <span className="block text-2xl font-display font-semibold text-[#071426]">2 Hrs</span>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-[#071426]/50">Avg. Response Time</span>
              </div>
              <div>
                <span className="block text-2xl font-display font-semibold text-[#00CFFF]">₦4.8M+</span>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-[#071426]/50">Client Revenue Generated</span>
              </div>
            </motion.div>

          </div>

          {/* Right Visual Graphic Card (High-fidelity Mock Interface display) */}
          <motion.div 
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            <div className="relative bg-gradient-to-tr from-[#0a1e36] to-[#071426] border border-[#00CFFF]/20 rounded-2xl p-5 md:p-6 shadow-2xl shadow-[#00CFFF]/5 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00CFFF]/10 rounded-full blur-2xl pointer-events-none" />
              
              {/* Fake Window Frame Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
                <div className="px-3 py-0.5 rounded bg-white/5 font-mono text-[9px] text-[#D9E3EA]/40">
                  astrid-studio-production-engine.sh
                </div>
                <div className="w-4" />
              </div>

              {/* Mock Terminal/Editor Content */}
              <div className="font-mono text-xs text-[#D9E3EA]/90 space-y-3.5 leading-relaxed">
                <div className="text-[#00CFFF] flex items-center gap-1.5 text-[11px] font-semibold">
                  <span>❯ npx astrid-studio-deploy --location="Ibadan, Oyo State"</span>
                </div>
                <div className="text-white/60 space-y-1 text-[11px]">
                  <p>✔ Authenticating secure 256-bit environment</p>
                  <p>✔ Initializing Astrid Studio client-first design system</p>
                  <p>✔ Activating cloud infrastructure on regional nodes</p>
                </div>
                
                {/* Visual diagram representation of digital solutions */}
                <div className="bg-[#071426]/80 rounded-lg p-3.5 border border-white/5 space-y-2.5">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-[#7DE3FF] font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Turnaround Index:
                    </span>
                    <span className="text-[#00CFFF] font-semibold bg-[#00CFFF]/10 px-1.5 py-0.5 rounded">Fast-Track Mode</span>
                  </div>
                  
                  {/* Custom CSS loader bar simulation */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] text-[#D9E3EA]/40">
                      <span>Full-Stack Compilation</span>
                      <span>100% Ready</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-gradient-to-r from-[#00CFFF] to-[#7DE3FF] h-full w-[100%] rounded-full" />
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-[#7DE3FF]/80 flex items-center gap-1.5 bg-[#00CFFF]/5 p-2 rounded border border-[#00CFFF]/10">
                  <Award className="w-4 h-4 text-[#00CFFF]" />
                  <span>"Providing absolute transparency & Astrid Studio code."</span>
                </div>
              </div>
            </div>
            
            {/* Absolute side badge */}
            <div className="absolute -bottom-5 -right-2 bg-gradient-to-r from-[#00CFFF] to-[#7DE3FF] text-[#071426] font-display font-semibold text-[11px] px-3.5 py-2.5 rounded-xl shadow-lg flex items-center gap-2 transform rotate-1">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              100% Client Trust Rating
            </div>
          </motion.div>

        </div>
      </header>

      {/* VERIFIED TRUST TAGS / MERCHANT CONTEXT */}
      <section className="bg-[#071426]/80 py-8 border-y border-white/5 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="text-center md:text-left space-y-1">
            <span className="text-[10px] font-mono text-[#00CFFF] uppercase tracking-widest">TRANSPARENCY MANDATE</span>
            <h3 className="text-sm font-semibold text-white">How we build trust and bypass general digital solutions headaches:</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 w-full md:w-auto">
            <div className="bg-white/[0.01] border border-white/5 p-3 rounded-lg text-center">
              <span className="block text-xs font-mono text-[#7DE3FF]">Modern Tech</span>
              <span className="text-[10px] text-[#D9E3EA]/50 font-sans font-light">Fast & Scalable</span>
            </div>
            <div className="bg-white/[0.01] border border-white/5 p-3 rounded-lg text-center">
              <span className="block text-xs font-mono text-[#7DE3FF]">No Templates</span>
              <span className="text-[10px] text-[#D9E3EA]/50 font-sans font-light">100% Custom Code</span>
            </div>
            <div className="bg-white/[0.01] border border-white/5 p-3 rounded-lg text-center">
              <span className="block text-xs font-mono text-[#7DE3FF]">Direct Quotes</span>
              <span className="text-[10px] text-[#D9E3EA]/50 font-sans font-light">No Hidden Fees</span>
            </div>
            <div className="bg-white/[0.01] border border-white/5 p-3 rounded-lg text-center">
              <span className="block text-xs font-mono text-[#7DE3FF]">Ibadan Presence</span>
              <span className="text-[10px] text-[#D9E3EA]/50 font-sans font-light">Local Consultations</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CORE SOLUTIONS PRACTICE AREAS (Feature grid) */}
      <section className="py-20 md:py-28 px-6 relative z-10" id="solutions-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-7xl mx-auto space-y-16"
        >
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono text-[#00CFFF] tracking-widest uppercase bg-[#00CFFF]/5 px-3.5 py-1 rounded-full border border-[#00CFFF]/10">
              OUR PRACTICE AREAS
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-[#071426]">
              Astrid Studio digital solutions crafted to scale your business.
            </h2>
            <p className="text-sm text-[#071426]/70 font-light">
              Unlike generic, slow-loading platforms, we build direct, optimized code. Click any solution to immediately configure it in our price calculator.
            </p>
          </div>

          {/* Practice Areas Cards Grid */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {SERVICES.map((srv) => (
              <motion.div
                key={srv.id}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
                }}
                onClick={() => selectServicePreset(srv.id)}
                className="group relative bg-[#071426] border border-white/10 hover:border-[#00CFFF]/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#00CFFF]/10 flex flex-col justify-between cursor-pointer text-white"
              >
                <div className="space-y-4">
                  {/* Icon & Label */}
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-xl bg-white/5 text-white group-hover:bg-[#00CFFF] group-hover:text-[#071426] transition-all duration-300">
                      {getServiceIcon(srv.id)}
                    </div>
                    <span className="text-[10px] font-mono text-[#D9E3EA]/70 tracking-wider uppercase bg-white/5 border border-white/10 px-2.5 py-0.5 rounded">
                      From ₦{(srv.basePriceNaira / 1000).toFixed(0)}k
                    </span>
                  </div>

                  {/* Text Description */}
                  <div className="space-y-1.5">
                    <h3 className="font-display font-medium text-lg text-white group-hover:text-[#00CFFF] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-[#D9E3EA]/70 leading-relaxed font-light">
                      {srv.description}
                    </p>
                  </div>

                  {/* Core Stack */}
                  <div className="flex flex-wrap gap-1 pt-2">
                    {srv.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="text-[9px] font-mono text-[#D9E3EA]/60 bg-white/5 px-2 py-0.5 rounded">
                        {tech}
                      </span>
                    ))}
                    {srv.technologies.length > 3 && (
                      <span className="text-[9px] font-mono text-[#00CFFF] bg-white/5 px-1.5 py-0.5 rounded">
                        +{srv.technologies.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Arrow Action Indicator */}
                <div className="pt-5 mt-5 border-t border-white/5 flex items-center justify-between text-xs text-[#D9E3EA]/50 font-mono group-hover:text-white transition-colors">
                  <span>Standard turnaround: <strong className="text-white">{srv.baseDays} days</strong></span>
                  <div className="flex items-center gap-1 text-[#00CFFF] opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                    <span>Configure</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </motion.div>
      </section>

      {/* ADDRESSING CUSTOMER PAIN POINTS & ACTIONS */}
      <section className="py-20 bg-transparent px-6 relative z-10 border-t border-b border-[#071426]/10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-xs font-mono text-[#00CFFF] uppercase tracking-widest">WHY ASTRID STUDIO</span>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-[#071426] leading-snug">
              Bypassing the standard headaches of local software engineering.
            </h2>
            <p className="text-sm text-[#071426]/70 leading-relaxed font-light">
              Finding highly qualified digital specialists in Nigeria with fast, reliable turnarounds is notoriously difficult. Astrid Studio addresses these core pain points through transparent systems, direct feedback loops, and registered corporate compliance.
            </p>

            <div className="space-y-4 font-mono text-xs">
              <div className="p-4 rounded-xl border border-red-500/20 bg-[#071426] flex gap-4 text-white">
                <div className="text-red-500 shrink-0 font-medium bg-red-500/10 px-2 py-1 rounded h-fit">PAIN</div>
                <div className="space-y-1">
                  <h4 className="text-white font-medium">Slow Turnarounds & Stale Communication</h4>
                  <p className="text-[11px] text-[#D9E3EA]/60 leading-normal font-light">Many agencies hide behind endless email threads and exceed deadlines by months, stalling your launch plans.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[#00CFFF]/25 bg-[#071426] flex gap-4 text-white">
                <div className="text-[#00CFFF] shrink-0 font-medium bg-[#00CFFF]/10 px-2 py-1 rounded h-fit">CURE</div>
                <div className="space-y-1">
                  <h4 className="text-white font-medium">Astrid Studio Direct-To-Client Strategy</h4>
                  <p className="text-[11px] text-[#D9E3EA]/60 leading-normal font-light">We implement direct WhatsApp feedback groups and localized consultation meetings in Ibadan. You get immediate status reports and real-time updates.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-white"
          >
            
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              className="bg-[#071426] border border-white/10 p-6 rounded-2xl space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 text-white flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-[#00CFFF]" />
              </div>
              <h3 className="font-display font-medium text-base text-white">Full Privacy</h3>
              <p className="text-xs text-[#D9E3EA]/70 leading-relaxed font-light">
                We safeguard your concepts with strict professional NDAs. Rest easy knowing your payment and strategy are fully secure.
              </p>
            </motion.div>

            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              className="bg-[#071426] border border-white/10 p-6 rounded-2xl space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 text-white flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-display font-medium text-base text-white">Guaranteed Deadlines</h3>
              <p className="text-xs text-[#D9E3EA]/70 leading-relaxed font-light">
                If our direct consultation calculator states a project takes 14 days, we commit. Missing milestones results in standard discount credits.
              </p>
            </motion.div>

            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              className="bg-[#071426] border border-white/10 p-6 rounded-2xl space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 text-white flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-display font-medium text-base text-white">Certified Experts</h3>
              <p className="text-xs text-[#D9E3EA]/70 leading-relaxed font-light">
                Your code is engineered exclusively by senior full-stack developers and cloud specialists, avoiding amateur mistakes.
              </p>
            </motion.div>

            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              className="bg-[#071426] border border-white/10 p-6 rounded-2xl space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 text-white flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="font-display font-medium text-base text-white">Direct Communication</h3>
              <p className="text-xs text-[#D9E3EA]/70 leading-relaxed font-light">
                Bypass project managers. Speak, chat, or share wireframes directly with the senior engineer working on your project.
              </p>
            </motion.div>

          </motion.div>

        </motion.div>
      </section>

      {/* INTERACTIVE CALCULATOR SECTION */}
      <section className="py-20 md:py-28 px-6 relative z-10" id="calculator-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-7xl mx-auto space-y-12"
        >
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono text-[#00CFFF] tracking-widest uppercase bg-[#00CFFF]/5 px-3.5 py-1 rounded-full border border-[#00CFFF]/10">
              INTERACTIVE INVESTMENT PLANNER
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-[#071426]">
              Configure your Astrid Studio solution in real-time.
            </h2>
            <p className="text-sm text-[#071426]/70 font-light">
              Select your parameters below to see an instant, transparent fee calculation and recommended tech stack under our strict no-hidden-cost guarantee.
            </p>
          </div>

          <InteractiveCalculator 
            onQuoteLocked={handleQuoteLocked} 
            selectedServicePreset={activePreset}
          />

        </motion.div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-20 md:py-28 bg-transparent px-6 relative z-10" id="testimonials-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-7xl mx-auto space-y-16"
        >
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs font-mono text-[#00CFFF] tracking-widest uppercase bg-[#00CFFF]/5 px-3.5 py-1 rounded-full border border-[#00CFFF]/10 h-fit w-fit block">
                CLIENT SOCIAL PROOF
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-[#071426]">
                Success stories from Oyo State and beyond.
              </h2>
            </div>
            <p className="text-sm text-[#071426]/60 max-w-md">
              Read verified testimonials from local founders, directors, and managers who scaled their workflow efficiency through Astrid Studio.
            </p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.id}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
                }}
                className="bg-[#071426] border border-white/10 p-6 rounded-2xl relative flex flex-col justify-between shadow-lg shadow-[#071426]/20 text-white"
              >
                {/* Quote Icon overlay */}
                <div className="absolute top-6 right-6 text-[#00CFFF]/10">
                  <Quote className="w-10 h-10 fill-current" />
                </div>

                <div className="space-y-4">
                  {/* Rating stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>

                  {/* Quote Body */}
                  <p className="text-xs md:text-sm text-[#D9E3EA]/85 leading-relaxed italic font-light">
                    "{t.quote}"
                  </p>
                </div>

                {/* Profile card footer */}
                <div className="flex items-center gap-3.5 pt-6 mt-6 border-t border-white/5">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#00CFFF]/20"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-display font-medium text-xs text-white leading-tight">{t.name}</h4>
                    <span className="block text-[10px] text-[#D9E3EA]/50 font-mono">
                      {t.role}, {t.company}
                    </span>
                    <span className="block text-[9px] text-[#D9E3EA]/70 font-mono flex items-center gap-0.5 mt-0.5">
                      <MapPin className="w-2.5 h-2.5 text-[#00CFFF]" /> {t.location}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </motion.div>
      </section>

      {/* ACCORDION FAQ SECTION */}
      <section className="py-20 md:py-28 px-6 relative z-10" id="faq-section-block">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-7xl mx-auto space-y-14"
        >
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono text-[#00CFFF] tracking-widest uppercase bg-[#00CFFF]/5 px-3.5 py-1 rounded-full border border-[#00CFFF]/10">
              COMMONLY ASKED QUESTIONS
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-[#071426]">
              Need answers? We believe in transparent systems.
            </h2>
            <p className="text-sm text-[#071426]/70">
              If your question is not listed below, click our direct WhatsApp option at the bottom to consult instantly with an engineering manager.
            </p>
          </div>

          <FAQAccordion items={FAQS} />

        </motion.div>
      </section>

      {/* LEAD ACQUISITION / CONTACT FORM SECTION */}
      <section className="py-20 bg-transparent px-6 relative z-10 border-t border-[#071426]/10" id="consultation-form-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          
          {/* Left Text Support Info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-mono text-[#00CFFF] tracking-widest uppercase">ACTION / NEXT STEP</span>
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-[#071426] leading-snug">
              Schedule your introductory session today.
            </h2>
            <p className="text-sm text-[#071426]/70 leading-relaxed font-light">
              We do not believe in cold generic sales-pitches. Your introductory consultation session is entirely strategical: we will map your target audience, critique your wireframe concepts, and outline a realistic path to deployment.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-[#071426]/5 text-[#071426]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs text-[#071426]">Under 2-Hour Strategy Feedback</h4>
                  <p className="text-[11px] text-[#071426]/60 leading-relaxed">No days of waiting. We process incoming consultation schedules rapidly inside Oyo State operating hours.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-[#071426]/5 text-[#071426]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs text-[#071426]">Astrid Studio Quotation Document</h4>
                  <p className="text-[11px] text-[#071426]/60 leading-relaxed">Receive a custom PDF breakdown with details, timelines, milestones, and payment setups.</p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Callout */}
            <div className="p-5 rounded-2xl bg-[#00CFFF]/5 border border-[#00CFFF]/25 space-y-3 font-mono text-xs">
              <span className="text-[10px] text-[#071426]/80 tracking-wider uppercase flex items-center gap-1">
                <MessageSquare className="w-3.5 h-3.5 animate-pulse text-[#00CFFF]" /> Direct WhatsApp Consultation
              </span>
              <p className="text-[11px] text-[#071426]/70 leading-normal font-light">
                Want to speak immediately to our lead architect? Click below to chat directly with our Ibadan office.
              </p>
              <a
                href="https://wa.me/2347016119427?text=Hi%20Astrid%20Studio,%20we%20want%20to%20consult%20on%20a%20digital%20solution%20project."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-white bg-green-500 hover:bg-green-600 border border-green-500 px-4 py-2.5 rounded-lg transition-all cursor-pointer shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                Chat live on WhatsApp
              </a>
            </div>

          </div>

          {/* Right Lead Capture Form Component */}
          <div className="lg:col-span-7">
            <ContactForm prefilledEstimate={lockedQuote} />
          </div>

        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#050f1c] border-t border-white/5 py-12 px-6 relative z-10 text-xs text-[#D9E3EA]/60">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: Brand details */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="font-display font-extrabold text-base tracking-wider text-white">
                ASTRID<span className="text-[#00CFFF]">.</span>
              </span>
              <span className="bg-white/5 px-2 py-0.5 rounded text-[9px] font-mono uppercase text-[#D9E3EA]/50">Oyo State</span>
            </div>
            <p className="leading-relaxed text-[11px] font-light">
              High-converting minimalist digital solutions designed to scale Oyo State and Nigerian businesses with absolute reliability and speed.
            </p>
            <span className="block text-[10px] font-mono text-[#00CFFF]/80">
              Modern Craftsmanship
            </span>
          </div>

          {/* Column 2: Quick scroll links */}
          <div className="space-y-3">
            <h4 className="font-mono text-[10px] text-white uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-[11px]">
              <li><button onClick={() => scrollToSection('home')} className="hover:text-white hover:underline transition-all cursor-pointer">Back to Top</button></li>
              <li><button onClick={() => scrollToSection('solutions-section')} className="hover:text-white hover:underline transition-all cursor-pointer">Our Solutions</button></li>
              <li><button onClick={() => scrollToSection('calculator-section')} className="hover:text-white hover:underline transition-all cursor-pointer">Investment Calculator</button></li>
              <li><button onClick={() => scrollToSection('testimonials-section')} className="hover:text-white hover:underline transition-all cursor-pointer">Success Stories</button></li>
            </ul>
          </div>

          {/* Column 3: Contact indices */}
          <div className="space-y-3">
            <h4 className="font-mono text-[10px] text-white uppercase tracking-wider">Get In Touch</h4>
            <ul className="space-y-2 text-[11px] font-mono">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#00CFFF]" />
                <a href="mailto:info.astridstudio.00183@gmail.com" className="hover:text-white">info.astridstudio.00183@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#00CFFF]" />
                <a href="tel:+2347016119427" className="hover:text-white">+234 701 611 9427</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#00CFFF] shrink-0 mt-0.5" />
                <span>Akobo ojurin, Ibadan Oyo State Nigeria.</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Compliance and Social indicators */}
          <div className="space-y-3">
            <h4 className="font-mono text-[10px] text-white uppercase tracking-wider">Security & Compliance</h4>
            <div className="space-y-2 text-[11px]">
              <div className="flex items-center gap-1.5 text-white/80 font-mono">
                <Lock className="w-3.5 h-3.5 text-green-400" />
                <span>SSL Encrypted Host</span>
              </div>
              <p className="leading-relaxed text-[10px] text-[#D9E3EA]/40">
                All communications and locally submitted briefs are locked using modern industry privacy layers.
              </p>
              <div className="pt-2 flex gap-3">
                <a href="https://tiktok.com/@astrid.00183" target="_blank" rel="noreferrer" className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white transition-colors" aria-label="TikTok">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.63 4.18 1.13 1.2 2.69 1.91 4.34 2.02v3.7c-1.8-.02-3.53-.66-4.94-1.8-.14-.11-.26-.24-.38-.37V15c-.01 3.12-1.8 6.01-4.66 7.28-2.87 1.27-6.24.78-8.62-1.25s-3.32-5.32-2.39-8.32c.93-3 3.73-5.06 6.89-5.11.03.01.07.01.1.01V11c-1.63.1-3.07 1.18-3.55 2.76-.48 1.58-.02 3.32 1.15 4.41s2.88 1.34 4.3.62c1.42-.72 2.27-2.27 2.28-3.87V.02z"/></svg>
                </a>
                <a href="https://youtube.com/@astrid.00183" target="_blank" rel="noreferrer" className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white transition-colors" aria-label="YouTube">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
                <a href="https://instagram.com/@astrid.00183" target="_blank" rel="noreferrer" className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white transition-colors" aria-label="Instagram">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                </a>
                <a href="https://facebook.com/@astrid.00183" target="_blank" rel="noreferrer" className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white transition-colors" aria-label="Facebook">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
                </a>
              </div>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-white/5 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#D9E3EA]/40">
          <div>
            &copy; {new Date().getFullYear()} Astrid Studio. All Rights Reserved.
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <span>&middot;</span>
            <a href="#" className="hover:text-white">Terms of Engagement</a>
          </div>
        </div>
      </footer>

      {/* FLOATING ACTION BUTTONS GROUP */}
      <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5 sm:gap-3">
        {/* Gmail Button (positioned directly above the WhatsApp button) */}
        <motion.a
          href="mailto:info.astridstudio.00183@gmail.com"
          title="Send Email"
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.95 }}
          className="w-8 h-8 sm:w-9 sm:h-9 md:w-[44px] md:h-[44px] lg:w-[52px] lg:h-[52px] xl:w-[60px] xl:h-[60px] rounded-full bg-[#071426] border border-[#00CFFF]/25 text-[#00CFFF] hover:border-[#00CFFF] hover:text-white flex items-center justify-center shadow-lg shadow-[#00CFFF]/5 cursor-pointer mr-[4px] sm:mr-[4px] lg:mr-[6px] xl:mr-[6px]"
          id="floating-email-cta"
        >
          <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 xl:w-7 xl:h-7" />
        </motion.a>

        {/* Floating WhatsApp CTA with Pop-up Badge */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Pop-up bubble tip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 3, duration: 0.5 }}
            className="hidden sm:flex items-center gap-2 bg-[#071426]/90 border border-[#00CFFF]/20 text-[10px] lg:text-[11px] font-mono py-1.5 lg:py-2 px-3 lg:px-3.5 rounded-xl shadow-xl backdrop-blur-md text-white"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span>Need a direct quote? Chat on WhatsApp</span>
          </motion.div>

          {/* Floating Circular Pulsing WhatsApp Button */}
          <motion.a
            href="https://wa.me/2347016119427?text=Hi%20Astrid%20Studio,%20we%20want%20to%20consult%20on%20a%20digital%20solution%20project."
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-10 h-10 sm:w-[44px] sm:h-[44px] md:w-[52px] md:h-[52px] lg:w-[64px] lg:h-[64px] xl:w-[76px] xl:h-[76px] rounded-full bg-green-500 text-white flex items-center justify-center shadow-2xl shadow-green-500/20 cursor-pointer overflow-hidden group"
            id="floating-whatsapp-trigger"
          >
            {/* Pulsing ring background */}
            <span className="absolute inset-0 rounded-full border border-green-400 animate-ping opacity-40 scale-110 pointer-events-none" />
            <svg 
              className="w-5 h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-[30px] lg:h-[30px] xl:w-[36px] xl:h-[36px] fill-current group-hover:rotate-6 transition-transform duration-300"
              viewBox="0 0 24 24"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.6.95 3.167 1.45 4.809 1.454 5.421.003 9.832-4.409 9.835-9.83.001-2.628-1.01-5.1-2.851-6.942-1.841-1.842-4.288-2.856-6.918-2.857-5.427 0-9.838 4.412-9.841 9.835-.001 1.77.464 3.5 1.346 5.038l-.988 3.61 3.71-.973zm11.233-6.932c-.3-.15-1.771-.875-2.04-.972-.269-.099-.465-.148-.659.15-.195.297-.753.972-.922 1.169-.17.197-.339.222-.639.072-.3-.15-1.266-.467-2.41-1.488-.89-.794-1.49-1.775-1.665-2.075-.175-.3-.019-.461.13-.61.135-.133.3-.349.45-.523.15-.174.2-.3.3-.497.099-.198.05-.372-.025-.521-.075-.15-.659-1.588-.902-2.174-.236-.57-.477-.491-.659-.5-.17-.008-.365-.01-.56-.01s-.51.074-.777.365c-.266.297-1.02 1.002-1.02 2.443s1.047 2.826 1.192 3.023c.145.196 2.059 3.144 4.986 4.41.696.302 1.24.482 1.662.617.7.223 1.338.192 1.843.117.562-.083 1.771-.724 2.02-1.417.247-.692.247-1.287.172-1.417-.074-.13-.27-.208-.57-.358z"/>
            </svg>
          </motion.a>
        </div>
      {/* POPPING VIEW / VISIT / ORDER COUNTER (At the side - bottom-left) */}
      <div className="fixed left-4 bottom-6 z-40">
        <AnimatePresence mode="wait">
          {!isTrackerHovered && !isTrackerClicked ? (
            /* Icon State */
            <motion.button
              key="tracker-icon"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onMouseEnter={() => setIsTrackerHovered(true)}
              onClick={() => setIsTrackerClicked(true)}
              className="w-8 h-8 sm:w-9 sm:h-9 md:w-[44px] md:h-[44px] lg:w-[52px] lg:h-[52px] xl:w-[60px] xl:h-[60px] rounded-full bg-[#071426] border border-[#00CFFF]/25 text-[#00CFFF] hover:text-white hover:border-[#00CFFF] flex items-center justify-center shadow-lg shadow-[#00CFFF]/5 cursor-pointer relative"
              id="popping-stats-icon"
              title="Live Traffic Tracker"
            >
              <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 xl:w-7 xl:h-7" />
              {/* Pulsing indicator */}
              <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-green-500"></span>
              </span>
            </motion.button>
          ) : (
            /* Expanded Stats Card */
            <motion.div
              key="tracker-card"
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              onMouseLeave={() => setIsTrackerHovered(false)}
              className="bg-[#071426]/95 border border-[#00CFFF]/25 rounded-xl p-2 sm:p-2.5 md:p-3 lg:p-3.5 xl:p-4 shadow-xl shadow-[#00CFFF]/10 backdrop-blur-md w-[135px] sm:w-[150px] md:w-[170px] lg:w-[200px] xl:w-[240px] font-mono text-[8px] sm:text-[9px] md:text-[10px] lg:text-[11px] xl:text-[12px] space-y-1.5 sm:space-y-2 lg:space-y-2.5 xl:space-y-3 relative overflow-hidden text-white"
              id="popping-stats-card"
            >
              {/* Close Button for touch screens / click state */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsTrackerClicked(false);
                  setIsTrackerHovered(false);
                }}
                className="absolute top-1 right-2 text-white/40 hover:text-white text-[9px] font-sans cursor-pointer"
              >
                ✕
              </button>
 
              <div className="flex items-center justify-between border-b border-white/5 pb-2 pr-4">
                <span className="text-[#00CFFF] uppercase tracking-wider font-semibold">Live Tracker</span>
                <span className="flex h-1.5 w-1.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
                </span>
              </div>
 
              <div className="space-y-1.5 text-left">
                {/* Views row */}
                <div className="flex items-center justify-between">
                  <span className="text-[#D9E3EA]/50">Views Today:</span>
                  <motion.span
                    key={visitorStats.views}
                    animate={lastUpdated === 'views' ? { scale: [1, 1.25, 1], color: ['#fff', '#00CFFF', '#fff'] } : {}}
                    transition={{ duration: 0.4 }}
                    className="text-white font-medium"
                  >
                    {visitorStats.views}
                  </motion.span>
                </div>
 
                {/* Visits row */}
                <div className="flex items-center justify-between">
                  <span className="text-[#D9E3EA]/50">Active Sessions:</span>
                  <motion.span
                    key={visitorStats.visits}
                    animate={lastUpdated === 'visits' ? { scale: [1, 1.25, 1], color: ['#fff', '#7DE3FF', '#fff'] } : {}}
                    transition={{ duration: 0.4 }}
                    className="text-white font-medium"
                  >
                    {visitorStats.visits}
                  </motion.span>
                </div>
 
                {/* Orders row */}
                <div className="flex items-center justify-between">
                  <span className="text-[#D9E3EA]/50">Orders Secured:</span>
                  <motion.span
                    key={visitorStats.orders}
                    animate={lastUpdated === 'orders' ? { scale: [1, 1.4, 1], color: ['#fff', '#22c55e', '#fff'] } : {}}
                    transition={{ duration: 0.4 }}
                    className="text-[#7DE3FF] font-semibold flex items-center gap-1"
                  >
                    {visitorStats.orders}
                  </motion.span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
