import React from "react";
import { personalInfo, navLinks } from "../constants";
import { GithubIcon, LinkedinIcon, MailIcon } from "../components/Icons";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t theme-border py-12 theme-bg-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Identity */}
          <div className="text-center md:text-left">
            <a
              href="#hero"
              className="text-lg font-bold theme-text-heading tracking-tight"
            >
              {personalInfo.name}
            </a>
            <p className="text-xs theme-text-muted mt-1 max-w-sm">
              {personalInfo.tagline}
            </p>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs theme-text-muted">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="hover:theme-accent-text transition-colors font-medium"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full theme-subtle theme-text-muted hover:theme-accent-text transition-all"
              aria-label="GitHub"
            >
              <GithubIcon className="size-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full theme-subtle theme-text-muted hover:theme-accent-text transition-all"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="size-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2 rounded-full theme-subtle theme-text-muted hover:theme-accent-text transition-all"
              aria-label="Email"
            >
              <MailIcon className="size-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t theme-border text-center text-xs theme-text-muted">
          <p>
            © {currentYear} {personalInfo.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
