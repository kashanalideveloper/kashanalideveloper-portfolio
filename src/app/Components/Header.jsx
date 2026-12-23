// src/app/Components/Header.jsx
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import ThemeSwitcher from "./ThemeSwitcher";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "./LanguageContext";

export default function Header({ onOpenSearch, onOpenMobileMenu }) {
  const { t, lang } = useLanguage();
  const pathname = usePathname();
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsServicesOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false);
    }, 200);
  };

  const customServices = [
    { name: "Custom Web Development", href: "/services/web-development" },
    { name: "React.js Development", href: "/services/react-development" },
    { name: "Next.js Development", href: "/services/nextjs-development" },
  ];

  const otherServices = [
    { name: "WordPress Development", href: "/services/wordpress-development" },
    { name: "WooCommerce Development", href: "/services/woocommerce-development" },
    { name: "Website Redesign", href: "/services/website-redesign" },
    { name: "Performance Optimization", href: "/services/performance-optimization" },
    { name: "Website Maintenance", href: "/services/website-maintenance" },
  ];

  const navLinks = [
    { name: t("navHome"), href: "/" },
    { name: t("navAbout"), href: "/about" },
    { name: t("navWork"), href: "/projects" },
    { name: t("navBlog"), href: "/blog" },
    { name: t("navFaq"), href: "/faq" },
    { name: t("navContact"), href: "/contact" },
  ];

  return (
    <header className="animate-header-enter fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl z-50 rounded-2xl bg-white dark:bg-[#0c141d] backdrop-blur-xl border border-brandLine shadow-soft dark:shadow-[0_12px_32px_rgba(0,0,0,0.6)] transition-all duration-300 font-sans isolate">
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-brandPrimary/5 dark:via-cyan-500/8 to-transparent rounded-2xl pointer-events-none" />

      <nav
        className="h-[68px] px-5 sm:px-6 lg:px-8 flex items-center justify-between relative z-10"
        aria-label="Main Navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group shrink-0 transition-transform duration-300 hover:scale-[1.01]"
          aria-label="Malik Kashan Homepage"
        >
          <Logo size={38} priority />
          <div className="flex flex-col justify-center leading-none">
            <span className="text-xs sm:text-sm font-extrabold tracking-[0.14em] text-brandInk dark:text-white uppercase">
              Malik Kashan
            </span>
            <span className="hidden sm:block text-[7px] sm:text-[8px] font-semibold tracking-[0.28em] text-brandPrimary uppercase mt-1">
              Business Web Specialist
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="hidden lg:flex items-center gap-5 xl:gap-7">
          <li>
            <Link
              href="/"
              className={`text-[11px] tracking-widest font-semibold uppercase transition-colors py-1 block ${
                pathname === "/"
                  ? "text-brandPrimary dark:text-brandPrimary font-bold"
                  : "text-brandInk dark:text-slate-100 hover:text-brandPrimary dark:hover:text-brandPrimary"
              }`}
            >
              {t("navHome")}
            </Link>
          </li>

          {/* Services Hover Dropdown */}
          <li
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Link
              href="/services"
              className="flex items-center gap-1 text-[11px] tracking-widest text-brandInk dark:text-slate-100 hover:text-brandPrimary dark:hover:text-brandPrimary font-semibold uppercase transition-colors py-1 cursor-pointer"
            >
              {t("navServices")}
              <svg
                className={`w-3 h-3 transition-transform duration-200 ${isServicesOpen ? "rotate-180" : ""}`}
                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </Link>

            {isServicesOpen && (
              <div 
                className="absolute top-full left-0 mt-3 w-80 bg-white/98 dark:bg-brandCard/98 backdrop-blur-2xl rounded-3xl shadow-2xl border border-brandLine/80 p-5 z-50 transition-all duration-150 ease-out origin-top animate-in fade-in zoom-in-95"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div className="mb-4 pb-3.5 border-b border-brandLine/60">
                  <p className="text-[10px] font-mono tracking-widest text-brandPrimary uppercase mb-2.5 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brandPrimary animate-pulse" />
                    {t("customDevelopment")}
                  </p>
                  <div className="space-y-1">
                    {customServices.map((s) => (
                      <Link key={s.name} href={s.href} onClick={() => setIsServicesOpen(false)}
                        className="block px-3.5 py-2 text-xs font-semibold text-brandInk dark:text-slate-200 hover:bg-brandPrimary/10 hover:text-brandPrimary rounded-xl transition-colors duration-150">
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-mono tracking-widest text-brandMuted uppercase mb-2.5 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brandMuted" />
                    {t("cmsOptimization")}
                  </p>
                  <div className="space-y-1">
                    {otherServices.map((s) => (
                      <Link key={s.name} href={s.href} onClick={() => setIsServicesOpen(false)}
                        className="block px-3.5 py-2 text-xs font-semibold text-brandInk dark:text-slate-200 hover:bg-brandPrimary/10 hover:text-brandPrimary rounded-xl transition-colors duration-150">
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </li>

          {navLinks.slice(1).map((link) => (
            <li key={link.name}>
              <Link href={link.href}
                className={`text-[11px] tracking-widest font-semibold uppercase transition-colors py-1 block ${
                  pathname === link.href
                    ? "text-brandPrimary dark:text-brandPrimary font-bold"
                    : "text-brandInk dark:text-slate-100 hover:text-brandPrimary dark:hover:text-brandPrimary"
                }`}>
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Search — desktop only */}
          <button onClick={onOpenSearch} aria-label={t("searchPlaceholder")}
            className="hidden lg:flex items-center justify-center w-9 h-9 rounded-xl border border-brandLine bg-white dark:bg-brandCard hover:border-brandPrimary/50 text-brandInk transition-all cursor-pointer">
            <svg className="w-4 h-4 text-brandMuted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
            </svg>
          </button>

          {/* Language — desktop only */}
          <div className="hidden lg:block">
            <LanguageSwitcher />
          </div>

          <ThemeSwitcher />

          {/* Let's Talk — desktop */}
          <Link href="/#contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[11px] font-bold tracking-widest text-white bg-brandPrimary hover:bg-brandSecondary rounded-xl transition-all uppercase shadow-md hover:shadow-[0_4px_16px_rgba(8,145,178,0.4)] hover:-translate-y-px">
            {t("letsTalk")}
          </Link>

          {/* Hamburger — mobile/tablet */}
          <button onClick={onOpenMobileMenu}
            className="lg:hidden flex flex-col justify-center items-center w-9 h-9 rounded-xl border border-brandLine bg-white dark:bg-brandCard hover:border-brandPrimary/50 transition-all cursor-pointer"
            aria-label="Toggle navigation menu">
            <div className="space-y-1.5 w-5">
              <span className="block h-0.5 w-full bg-brandInk dark:bg-white rounded-full" />
              <span className="block h-0.5 w-3/4 ml-auto bg-brandInk dark:bg-white rounded-full" />
              <span className="block h-0.5 w-full bg-brandInk dark:bg-white rounded-full" />
            </div>
          </button>
        </div>
      </nav>
    </header>
  );
}
