import React from "react";
import { achievements } from "../constants";
import { AwardIcon } from "../components/Icons";

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest uppercase text-teal-400 dark:text-teal-400 light:text-teal-600 mb-2">
            Recognition & Honors
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
            Honors & Achievements
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed">
            National algorithmic competitions, academic Dean's list distinctions, and engineering innovation showcases.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl bg-slate-900/50 dark:bg-slate-900/50 light:bg-white border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 hover:border-amber-500/40 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    {item.badge}
                  </span>
                  <span className="text-xs font-medium text-slate-400 dark:text-slate-400 light:text-slate-500">
                    {item.year}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mb-2 group-hover:text-amber-400 transition-colors">
                  {item.title}
                </h3>
                <div className="text-xs sm:text-sm font-semibold text-teal-400 dark:text-teal-400 light:text-teal-600 mb-4">
                  {item.organization}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-100 flex items-center gap-2 text-xs text-amber-400/90 font-medium">
                <AwardIcon className="size-4 text-amber-400" />
                <span>Verified Academic & Competitive Excellence</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;

