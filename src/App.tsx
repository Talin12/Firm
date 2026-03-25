/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import caLogo from "./assets/ca-logo.png";
import {
  Briefcase,
  Globe,
  ShieldCheck,
  TrendingUp,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About Us", href: "#" },
    { name: "Services", href: "#" },
    { name: "Insights", href: "#" },
    { name: "Case Studies", href: "#" },
    { name: "Team", href: "#" },
    { name: "Contact", href: "#" },
  ];

  return (
    <nav
      className={`fixed z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isScrolled
          ? "top-2 md:top-4 lg:top-6 left-2 md:left-4 lg:left-6 right-2 md:right-4 lg:right-6 rounded-full bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.08)] py-4 px-6 md:px-12 border border-zinc-200/50"
          : "top-2 md:top-4 lg:top-6 left-2 md:left-4 lg:left-6 right-2 md:right-4 lg:right-6 rounded-t-[2rem] lg:rounded-t-[3rem] bg-transparent py-6 px-6 md:px-12"
        }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center p-1">
            <img
              src={caLogo}
              alt="CA Logo"
              className="w-full h-full object-contain transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ filter: isScrolled ? "none" : "brightness(0) invert(1)" }}
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className={`text-xl md:text-2xl font-bold tracking-tight transition-colors duration-700 ${isScrolled ? "text-zinc-900" : "text-white"}`}>
              ABC ASSOCIATES
            </span>
            <span className={`text-[10px] md:text-xs font-medium tracking-widest uppercase transition-colors duration-700 ${isScrolled ? "text-zinc-500" : "text-zinc-300 opacity-80"}`}>
              Chartered Accountants
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-semibold transition-colors duration-500 hover:opacity-70 ${isScrolled ? "text-zinc-800" : "text-white"
                }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={`transition-colors duration-700 ${isScrolled ? "text-zinc-900" : "text-white"}`} />
          ) : (
            <Menu className={`transition-colors duration-700 ${isScrolled ? "text-zinc-900" : "text-white"}`} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white shadow-2xl p-8 flex flex-col space-y-6 lg:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xl font-bold text-zinc-900 border-b border-zinc-100 pb-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <div className="px-2 md:px-4 lg:px-6 pt-2 md:pt-4 lg:pt-6 pb-16 md:pb-24 bg-zinc-50">
      <section className="relative h-[calc(100vh-16px)] md:h-[calc(100vh-32px)] lg:h-[calc(100vh-48px)] flex items-center bg-black overflow-hidden rounded-[2rem] lg:rounded-[3xl] xl:rounded-[4rem] shadow-[0_30px_80px_rgba(0,0,0,0.3)] border border-black max-w-[1920px] mx-auto">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://res.cloudinary.com/duk9coqow/video/upload/so_0/v1774407958/Animate_coffee_in_202603250833_paedhc.jpg"
            className="w-full h-full object-cover opacity-60"
          >
            <source
              src="https://res.cloudinary.com/duk9coqow/video/upload/v1774407958/Animate_coffee_in_202603250833_paedhc.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-8xl font-bold text-white leading-[1.05] tracking-tight mb-8">
              Solving complex <br />
              <span className="text-zinc-400">business & tax</span> <br />
              challenges
            </h1>
            <p className="text-lg md:text-2xl text-zinc-300 leading-relaxed mb-10 max-w-2xl font-light">
              Decades of financial expertise with a business-first perspective.
              Precision, clarity, and trust in every audit.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black px-10 py-5 rounded-full font-bold text-lg shadow-2xl transition-all hover:bg-zinc-100"
            >
              Schedule a Consultation
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const ValueProposition = () => {
  const values = [
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "Business-first approach",
      description: "We align every financial solution with your broader business strategy to ensure practical, measurable impact."
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Multi jurisdictional expertise",
      description: "Our team operates across multiple regulatory systems, helping clients navigate complex cross-border tax laws with confidence."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Proven track record",
      description: "With decades of successful audits and advisory, we deliver consistent results in high-stakes matters."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Trusted by leading corporations",
      description: "Global enterprises rely on us as their long-term advisors for mission-critical financial and strategic decisions."
    }
  ];

  return (
    <section className="bg-zinc-50 relative z-20">
      {/* This header will occupy space after hero */}
      <div className="flex items-center border-b border-zinc-200/60 pb-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-zinc-900 tracking-tight"
          >
            Our value, <span className="text-zinc-400">your advantage</span>
          </motion.h2>
        </div>
      </div>

      {/* Grid Section */}
      <div className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.4
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: index * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
                  whileHover={{ y: -8 }}
                  className="group relative flex flex-col sm:flex-row gap-6 lg:gap-8 items-start p-8 lg:p-10 rounded-[2rem] bg-white border border-zinc-100/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:border-zinc-200 transition-all duration-500 overflow-hidden cursor-default h-full"
                >
                  {/* Accent top line on hover */}
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-zinc-800 to-black origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />

                  <div className="w-14 h-14 shrink-0 flex items-center justify-center rounded-2xl bg-zinc-50 text-zinc-600 group-hover:bg-black group-hover:text-white group-hover:scale-110 transition-all duration-500 ease-out">
                    {value.icon}
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 group-hover:text-black transition-colors duration-300">
                      {value.title}
                    </h3>
                    <p className="text-zinc-500 leading-relaxed group-hover:text-zinc-600 transition-colors duration-300">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-zinc-100 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 flex items-center justify-center">
            <img
              src={caLogo}
              alt="CA Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-zinc-900">
              ABC ASSOCIATES
            </span>
            <span className="text-[8px] font-medium tracking-widest uppercase text-zinc-500">
              Chartered Accountants
            </span>
          </div>
        </div>
        <div className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} ABC Associates. All rights reserved.
        </div>
        <div className="flex space-x-6 text-sm font-medium text-zinc-600">
          <a href="#" className="hover:text-black">Privacy Policy</a>
          <a href="#" className="hover:text-black">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans selection:bg-black selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <ValueProposition />
      </main>
      <Footer />
    </div>
  );
}
