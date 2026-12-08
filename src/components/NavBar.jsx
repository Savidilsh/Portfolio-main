import React, { useState, useEffect } from "react";
import { personalInfo, navLinks } from "../constants";
import { GithubIcon, LinkedinIcon, SunIcon, MoonIcon, DownloadIcon } from "./Icons";
import { useTheme } from "../context/ThemeContext";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "theme-nav shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 font-semibold tracking-tight text-lg"
          >
            <div className="size-9 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-400 p-[1.5px] shadow-sm shadow-teal-500/20 group-hover:scale-105 transition-transform">
              <div className="size-full theme-bg rounded-[10px] flex items-center justify-center font-bold theme-accent-text text-sm">
                SW
              </div>
            </div>
            <span className="hidden sm:inline-block font-semibold theme-text-heading group-hover:theme-accent-text transition-colors">
              {personalInfo.name}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 theme-surface px-2 py-1.5 rounded-full border theme-border">
            {navLinks.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-200 ${
                    isActive
                      ? "theme-accent-badge shadow-sm"
                      : "theme-text-muted hover:theme-text-heading"
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Actions: Socials, Theme Toggle, CV */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 theme-text-muted hover:theme-accent-text rounded-full transition-all"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="size-4.5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 theme-text-muted hover:theme-accent-text rounded-full transition-all"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="size-4.5" />
            </a>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              type="button"
              className="p-2 rounded-full theme-subtle theme-text-muted hover:text-amber-500 hover:border-amber-500/40 transition-all cursor-pointer"
              aria-label="Toggle dark / light theme"
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? (
                <SunIcon className="size-4.5 text-amber-400" />
              ) : (
                <MoonIcon className="size-4.5 text-slate-700" />
              )}
            </button>

            {/* Download CV CTA */}
            <a
              href={personalInfo.cvPath}
              download={personalInfo.cvFileName}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full theme-accent-badge hover:scale-[1.02] transition-all"
            >
              <DownloadIcon className="size-3.5" />
              <span>Resume</span>
            </a>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="lg:hidden p-2 theme-text-muted hover:theme-text-heading rounded-lg"
              aria-label="Toggle navigation menu"
            >
              <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 p-4 rounded-2xl theme-surface shadow-2xl flex flex-col gap-2 animate-fadeIn">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-sm font-semibold rounded-lg theme-text-body hover:theme-subtle transition-colors"
              >
                {item.name}
              </a>
            ))}
            <div className="pt-2 mt-2 border-t theme-border flex items-center justify-between gap-3">
              <a
                href={personalInfo.cvPath}
                download={personalInfo.cvFileName}
                className="flex items-center justify-center gap-2 flex-1 py-2 text-xs font-bold rounded-xl bg-teal-500 text-slate-950 font-medium"
              >
                <DownloadIcon className="size-4" />
                Download CV
              </a>
              <button
                onClick={toggleTheme}
                type="button"
                className="p-2.5 rounded-xl theme-subtle theme-text-body font-medium text-xs flex items-center gap-1.5"
              >
                {theme === "dark" ? <SunIcon className="size-4 text-amber-400" /> : <MoonIcon className="size-4" />}
                <span>{theme === "dark" ? "Light" : "Dark"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default NavBar;
