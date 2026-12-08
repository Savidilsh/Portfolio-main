import React from "react";
import { competitions } from "../constants";
import { AwardIcon } from "../components/Icons";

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
            Competition Wins & Honors
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base theme-text-muted leading-relaxed">
            Demonstrated problem-solving, algorithmic thinking, and rapid hardware-software prototyping in competitive engineering challenges.
          </p>
        </div>

        {/* Podium Ribbon Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="theme-card p-5 rounded-2xl flex flex-col items-center justify-center text-center">
            <span className="text-3xl mb-1">🥈</span>
            <span className="text-xs font-bold theme-accent-text uppercase tracking-wider">
              2nd Place Winner
            </span>
            <span className="text-sm font-extrabold theme-text-heading mt-0.5">
              AlgoXplore 1.0 CTF
            </span>
            <span className="text-[11px] theme-text-muted mt-0.5">National Challenge</span>
          </div>

          <div className="theme-card p-5 rounded-2xl flex flex-col items-center justify-center text-center">
            <span className="text-3xl mb-1">🏅</span>
            <span className="text-xs font-bold text-amber-500 uppercase tracking-wider">
              Grand Finalist
            </span>
            <span className="text-sm font-extrabold theme-text-heading mt-0.5">
              MoraXtream 9.0
            </span>
            <span className="text-[11px] theme-text-muted mt-0.5">Competitive Programming</span>
          </div>

          <div className="theme-card p-5 rounded-2xl flex flex-col items-center justify-center text-center">
            <span className="text-3xl mb-1">🏅</span>
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
              Grand Finalist
            </span>
            <span className="text-sm font-extrabold theme-text-heading mt-0.5">
              Code X 2025
            </span>
            <span className="text-[11px] theme-text-muted mt-0.5">Innovation Showcase</span>
          </div>

          <div className="theme-card p-5 rounded-2xl flex flex-col items-center justify-center text-center">
            <span className="text-3xl mb-1">🏆</span>
            <span className="text-xs font-bold text-amber-500 uppercase tracking-wider">
              Dean's Honor Roll
            </span>
            <span className="text-sm font-extrabold theme-text-heading mt-0.5">
              Semesters 1, 2 & 3
            </span>
            <span className="text-[11px] theme-text-muted mt-0.5">GPA: 3.86 / 4.00</span>
          </div>
        </div>

        {/* Detailed Competitions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {competitions.map((item, idx) => (
            <div
              key={idx}
              className="theme-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between group"
            >
              <div>
                {/* Header row */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{item.medal}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            item.badgeType === "winner"
                              ? "theme-accent-badge"
                              : "theme-secondary-badge"
                          }`}
                        >
                          {item.badgeText}
                        </span>
                        <span className="text-xs font-semibold theme-text-muted">
                          {item.date}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold theme-text-heading mt-1 group-hover:theme-accent-text transition-colors">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="text-xs sm:text-sm font-semibold theme-accent-text mb-3">
                  {item.organization} ·{" "}
                  <span className="theme-text-muted font-normal">{item.category}</span>
                </div>

                <p className="text-xs sm:text-sm theme-text-body leading-relaxed mb-6">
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Competitions;

