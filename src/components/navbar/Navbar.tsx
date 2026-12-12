import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";

import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";

function Navbar() {
  const { t, direction } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    {
      label: t.navbar.home,
      href: "#home",
    },
    {
      label: t.navbar.machine,
      href: "#machine",
    },
    {
      label: t.navbar.technology,
      href: "#technology",
    },
    {
      label: t.navbar.drinks,
      href: "#drinks",
    },
    {
      label: t.navbar.about,
      href: "#about",
    },
  ];

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">

        {/* =====================================================
            NAVBAR
        ====================================================== */}

        <nav className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080b0d]/80 px-4 py-3 shadow-2xl backdrop-blur-xl sm:px-5">

          {/* =================================================
              LOGO
          ================================================= */}

          <a
            href="#home"
            onClick={handleNavClick}
            className="group relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl sm:h-11 sm:w-11"
            aria-label="BeanBox"
          >
            <img
              src="/images/logo/beanbox-logo.png"
              alt="BeanBox"
              className="absolute left-1/2 top-[-1px] h-auto w-[86px] max-w-none -translate-x-1/2 object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* =================================================
              DESKTOP NAVIGATION
          ================================================= */}

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative text-sm font-medium text-white/55 transition-colors duration-300 hover:text-white"
              >
                {item.label}

                {/* Hover line */}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#20b2a6] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* =================================================
              DESKTOP ACTIONS
          ================================================= */}

          <div className="hidden items-center gap-3 lg:flex">

            {/* Language */}
            <LanguageSwitcher />

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-all duration-300 hover:border-[#20b2a6]/40 hover:bg-white/[0.06] hover:text-[#20b2a6]"
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {theme === "dark" ? (
                <Sun
                  size={18}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              ) : (
                <Moon
                  size={18}
                  className="transition-transform duration-300 group-hover:-rotate-12"
                />
              )}
            </button>

            {/* Contact */}
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#20b2a6] px-4 py-2.5 text-sm font-semibold text-[#061011] transition-all duration-300 hover:bg-[#28c5b8] hover:shadow-lg hover:shadow-[#20b2a6]/20"
            >
              {t.navbar.contact}

              <ArrowUpRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* =================================================
              MOBILE ACTIONS
          ================================================= */}

          <div className="flex items-center gap-2 lg:hidden">

            {/* Language */}
            <LanguageSwitcher />

            {/* Theme */}
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-all duration-300 hover:border-[#20b2a6]/40 hover:bg-white/[0.06] hover:text-[#20b2a6]"
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {theme === "dark" ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>

            {/* Menu Button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-all duration-300 hover:border-[#20b2a6]/40 hover:bg-white/[0.06] hover:text-white"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>
          </div>
        </nav>

        {/* =====================================================
            MOBILE MENU
        ====================================================== */}

        {isMenuOpen && (
          <div
            className={`mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#080b0d]/95 p-3 shadow-2xl backdrop-blur-xl ${
              direction === "rtl"
                ? "text-right"
                : "text-left"
            }`}
          >
            <div className="space-y-1">

              {/* Navigation Links */}
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-white/60 transition-all duration-200 hover:bg-white/[0.05] hover:text-white"
                >
                  {item.label}
                </a>
              ))}

              {/* Contact */}
              <a
                href="#contact"
                onClick={handleNavClick}
                className="mt-2 flex items-center justify-between rounded-xl bg-[#20b2a6] px-4 py-3 text-sm font-semibold text-[#061011] transition-all duration-300 hover:bg-[#28c5b8]"
              >
                <span>{t.navbar.contact}</span>

                <ArrowUpRight
                  size={16}
                  className={
                    direction === "rtl"
                      ? "rotate-[-90deg]"
                      : ""
                  }
                />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;