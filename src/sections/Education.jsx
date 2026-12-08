import React from "react";
import { education } from "../constants";
import { BookOpenIcon, CheckCircleIcon, MapPinIcon } from "../components/Icons";

const Education = () => {
  return (
    <section id="education" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest uppercase theme-accent-text mb-2">
            Academic Foundation
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold theme-text-heading tracking-tight">
            Education
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base theme-text-muted leading-relaxed">
            Rigorous undergraduate engineering curriculum and foundational physical science excellence.
          </p>
        </div>

        {/* Education Timeline / Cards */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-3xl theme-card group relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-2 rounded-xl theme-accent-badge">
                      <BookOpenIcon className="size-5" />
                    </div>
                    <span className="text-xs font-bold theme-accent-text uppercase tracking-wider">
                      {edu.period}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold theme-text-heading">
                    {edu.institution}
                  </h3>
                  <div className="text-sm sm:text-base font-semibold theme-text-body mt-1">
                    {edu.degree}
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1.5 text-xs theme-text-muted">
                  <div className="px-3 py-1 rounded-full theme-accent-badge font-bold">
                    {edu.gpa}
                  </div>
                  <div className="inline-flex items-center gap-1 font-medium">
                    <MapPinIcon className="size-3.5 theme-accent-text" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl theme-subtle mb-6">
                <span className="text-xs font-bold text-amber-500">
                  ★ {edu.honors}
                </span>
              </div>

              <p className="text-xs sm:text-sm theme-text-muted leading-relaxed mb-6">
                {edu.description}
              </p>

              <div className="space-y-2.5 pt-4 border-t theme-border">
                {edu.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5">
                    <CheckCircleIcon className="size-4 theme-accent-text shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm theme-text-body">
                      {h}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
