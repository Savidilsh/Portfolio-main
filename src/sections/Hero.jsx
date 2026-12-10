import React from "react";
import { personalInfo } from "../constants";
import { DownloadIcon, ChevronRightIcon } from "../components/Icons";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-teal-500/15 via-cyan-500/10 to-indigo-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-amber-500/5 blur-[90px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Avatar Profile Image */}
          <div className="relative mb-6 group">
            <div className="size-24 sm:size-28 md:size-32 rounded-full p-1 bg-gradient-to-tr from-teal-400 via-cyan-400 to-indigo-500 shadow-xl shadow-teal-500/20 group-hover:scale-105 transition-transform duration-300">
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                className="size-full rounded-full object-cover"
              />
            </div>
            <div className="absolute bottom-1 right-1 p-1.5 rounded-full theme-bg border-2 border-teal-400">
              <span className="block size-2.5 rounded-full bg-teal-400 animate-pulse"></span>
            </div>
          </div>

          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full theme-surface shadow-sm mb-6 hover:border-teal-500/40 transition-colors">
            <span className="text-xs font-semibold theme-text-body">
              Open to Research & Engineering Opportunities
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight theme-text-heading leading-[1.1] mb-6">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </h1>

          {/* Subtitle / Role */}
          <p className="text-lg sm:text-xl md:text-2xl font-semibold theme-text-body mb-6 max-w-3xl">
            {personalInfo.title} at{" "}
            <span className="theme-accent-text font-bold">
              {personalInfo.university}
            </span>
          </p>

          {/* Impact Statement */}
          <p className="text-sm sm:text-base md:text-lg theme-text-muted max-w-2xl leading-relaxed mb-10">
            Undergraduate researcher specialising in{" "}
            <strong className="theme-text-heading font-bold">
              Computer Vision
            </strong>
            ,{" "}
            <strong className="theme-text-heading font-bold">
              Vision-Language Models (VLMs)
            </strong>
            , and{" "}
            <strong className="theme-text-heading font-bold">
              Embodied AI
            </strong>
            . Former Research Assistant at MBZUAI (Prof. Ian Reid) &amp; first-author of VespaSeg.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-14">
            <a
              href="#publications"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-bold text-sm transition-all shadow-md shadow-teal-500/20 hover:scale-[1.02]"
            >
              <span>Publications &amp; Research</span>
              <ChevronRightIcon className="size-4" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full theme-surface theme-text-heading font-semibold text-sm hover:border-teal-500/40 transition-all hover:scale-[1.02]"
            >
              <span>Engineering Projects</span>
            </a>

            <a
              href="#competitions"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full theme-surface theme-text-heading font-semibold text-sm hover:border-amber-500/40 transition-all hover:scale-[1.02]"
            >
              <span>Awards</span>
              <span className="text-amber-500">🏆</span>
            </a>

            <a
              href={personalInfo.cvPath}
              download={personalInfo.cvFileName}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full theme-subtle theme-accent-text font-semibold text-sm border theme-border transition-all hover:scale-[1.02]"
            >
              <DownloadIcon className="size-4" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Quick Metrics / Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl pt-4">
            {personalInfo.stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl theme-card flex flex-col items-center justify-center text-center group"
              >
                <div className="text-2xl sm:text-3xl font-extrabold theme-text-heading tracking-tight group-hover:theme-accent-text transition-colors">
                  {stat.value}
                </div>
                <div className="text-xs font-bold theme-accent-text mt-1">
                  {stat.label}
                </div>
                <div className="text-[11px] theme-text-muted mt-0.5">
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
