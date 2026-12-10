// src/app/Components/MobileNavModal.jsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";
import ThemeSwitcher from "./ThemeSwitcher";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "./LanguageContext";

export default function MobileNavModal({ isOpen, onClose }) {
  const { t } = useLanguage();
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e) => {
        if (e.key === "Escape") onClose();
      };
      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "unset";
        document.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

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
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "100%", opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[99999] bg-white/98 dark:bg-[#071018]/98 backdrop-blur-2xl p-5 sm:p-8 flex flex-col overflow-y-auto w-screen h-screen font-sans"
          onClick={onClose}
        >
          <div
            className="flex items-center justify-between pb-6 border-b border-brandLine/60 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center gap-3 group shrink-0"
            >
              <Logo size={36} priority />
              <span className="text-sm font-extrabold tracking-[0.14em] text-brandInk dark:text-white uppercase">
                Malik Kashan
              </span>
            </Link>

            <button
              onClick={onClose}
              className="flex items-center justify-center w-11 h-11 rounded-full bg-brandSoft dark:bg-brandCard text-brandInk dark:text-white border border-brandLine transition-all cursor-pointer shadow-md"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div
            className="flex flex-col flex-grow max-w-2xl w-full mx-auto justify-between py-6"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col gap-4">
              <Link
                href="/"
                onClick={onClose}
                className="text-base sm:text-lg font-bold tracking-widest text-brandInk dark:text-slate-100 uppercase hover:text-brandPrimary transition-colors py-3 border-b border-brandLine/40 block"
              >
                {t("navHome")}
              </Link>

              <div className="py-3 border-b border-brandLine/40">
                <button
                  onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                  className="w-full flex items-center justify-between text-base sm:text-lg font-bold tracking-widest text-brandInk dark:text-slate-100 uppercase py-1 cursor-pointer hover:text-brandPrimary transition-colors"
                >
                  <span>{t("navServices")}</span>
                  <svg
                    className={`w-5 h-5 transition-transform duration-200 ${isMobileServicesOpen ? "rotate-180" : ""}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isMobileServicesOpen ? "max-h-[500px] opacity-100 mt-3" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pl-4 space-y-2.5 pb-2 border-l-2 border-brandPrimary/30">
                    <p className="text-xs font-mono text-brandPrimary uppercase tracking-wider font-bold">
                      {t("customDevelopment")}
                    </p>
                    {customServices.map((s) => (
                      <Link
                        key={s.name}
                        href={s.href}
                        onClick={() => {
                          onClose();
                          setIsMobileServicesOpen(false);
                        }}
                        className="block text-sm text-brandMuted hover:text-brandPrimary dark:text-slate-300 font-medium py-1 transition-colors"
                      >
                        {s.name}
                      </Link>
                    ))}
                    <p className="text-xs font-mono text-brandMuted uppercase tracking-wider font-bold mt-3">
                      {t("cmsOptimization")}
                    </p>
                    {otherServices.map((s) => (
                      <Link
                        key={s.name}
                        href={s.href}
                        onClick={() => {
                          onClose();
                          setIsMobileServicesOpen(false);
                        }}
                        className="block text-sm text-brandMuted hover:text-brandPrimary dark:text-slate-300 font-medium py-1 transition-colors"
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {navLinks.slice(1).map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={onClose}
                  className="text-base sm:text-lg font-bold tracking-widest text-brandInk dark:text-slate-100 uppercase hover:text-brandPrimary transition-colors py-3 border-b border-brandLine/40 block"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="pt-6 pb-4 border-t border-brandLine/60 flex flex-col gap-5 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-brandMuted uppercase tracking-wider">
                  Preferences
                </span>
                <div className="flex items-center gap-3">
                  <LanguageSwitcher />
                  <ThemeSwitcher />
                </div>
              </div>

              <Link
                href="/contact"
                onClick={onClose}
                className="w-full text-center py-4 text-xs font-bold tracking-widest text-white bg-brandPrimary rounded-xl uppercase shadow-lg hover:bg-brandSecondary transition-all block"
              >
                {t("letsTalk")}
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
