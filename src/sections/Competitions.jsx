import React from "react";
import { competitions } from "../constants";
import { ExternalLinkIcon } from "../components/Icons";

const Competitions = () => {
  return (
    <section id="competitions" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest uppercase theme-accent-text mb-2">
            Competitive Track Record
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold theme-text-heading tracking-tight">
            Competition Awards & Distinctions
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base theme-text-muted leading-relaxed">
            International hackathons, national AI challenges, cybersecurity CTFs, and robotics competitions.
          </p>
        </div>

        {/* Podium Ribbon Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="theme-card p-5 rounded-2xl flex flex-col items-center justify-center text-center">
            <span className="text-3xl mb-1">🥈</span>
            <span className="text-xs font-bold theme-accent-text uppercase tracking-wider">
              2nd Place · 2026
            </span>
            <span className="text-sm font-extrabold theme-text-heading mt-0.5">
              CODEFEST DevQuest
            </span>
            <span className="text-[11px] theme-text-muted mt-0.5">Team ForceByte</span>
          </div>

          <div className="theme-card p-5 rounded-2xl flex flex-col items-center justify-center text-center">
            <span className="text-3xl mb-1">🥈</span>
            <span className="text-xs font-bold theme-accent-text uppercase tracking-wider">
              Runner-up · 2025
            </span>
            <span className="text-sm font-extrabold theme-text-heading mt-0.5">
              IEEE SL AI Challenge
            </span>
            <span className="text-[11px] theme-text-muted mt-0.5">Team Jaspern</span>
          </div>

          <div className="theme-card p-5 rounded-2xl flex flex-col items-center justify-center text-center">
            <span className="text-3xl mb-1">🥈</span>
            <span className="text-xs font-bold theme-accent-text uppercase tracking-wider">
              2nd Place · 2024
            </span>
            <span className="text-sm font-extrabold theme-text-heading mt-0.5">
              AlgoXplore 1.0 CTF
            </span>
            <span className="text-[11px] theme-text-muted mt-0.5">National Cybersecurity</span>
          </div>

          <div className="theme-card p-5 rounded-2xl flex flex-col items-center justify-center text-center">
            <span className="text-3xl mb-1">🏆</span>
            <span className="text-xs font-bold text-amber-500 uppercase tracking-wider">
              Dean's List
            </span>
            <span className="text-sm font-extrabold theme-text-heading mt-0.5">
              Semesters 1, 2, 3 & 6
            </span>
            <span className="text-[11px] theme-text-muted mt-0.5">GPA: 3.84 / 4.00</span>
          </div>
        </div>

        {/* Detailed Competitions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {competitions.map((item, idx) => (
            <div
              key={idx}
              className="theme-card p-6 rounded-2xl flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{item.medal}</span>
                    <div>
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          item.badgeType === "winner"
                            ? "theme-accent-badge"
                            : "theme-secondary-badge"
                        }`}
                      >
                        {item.badgeText}
                      </span>
                      <h3 className="text-lg font-bold theme-text-heading mt-1.5 group-hover:theme-accent-text transition-colors">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="text-xs font-semibold theme-accent-text mb-3">
                  {item.organization}
                </div>

                <p className="text-xs sm:text-sm theme-text-body leading-relaxed mb-5">
                  {item.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t theme-border">
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 text-[11px] font-medium rounded-full theme-subtle theme-text-body"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {item.link && (
                  <div className="mt-4">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold theme-accent-text hover:underline"
                    >
                      <span>View Official Listing</span>
                      <ExternalLinkIcon className="size-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Competitions;
