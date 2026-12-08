import React from "react";
import { skillCategories, certifications } from "../constants";
import { AwardIcon } from "../components/Icons";

const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest uppercase theme-accent-text mb-2">
            Technical Repertoire
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold theme-text-heading tracking-tight">
            Skills & Competencies
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base theme-text-muted leading-relaxed">
            Core capabilities spanning deep learning frameworks, robotics navigation algorithms, low-level embedded systems, and CAD modeling.
          </p>
        </div>

        {/* Skills Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl theme-card flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold theme-text-heading mb-1">
                  {cat.category}
                </h3>
                <p className="text-xs theme-text-muted mb-6">
                  {cat.description}
                </p>

                <div className="space-y-2.5">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center justify-between p-2 rounded-xl theme-subtle"
                    >
                      <span className="text-xs font-semibold theme-text-body">
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full theme-accent-badge">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Certifications */}
        <div className="p-6 sm:p-8 rounded-3xl theme-surface border theme-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl theme-secondary-badge">
              <AwardIcon className="size-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold theme-text-heading">
                Verified Technical Certifications
              </h3>
              <p className="text-xs theme-text-muted">
                Specialized coursework and technical validations
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl theme-card flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-bold theme-text-heading mb-1">
                    {cert.name}
                  </div>
                  <div className="text-[11px] theme-accent-text font-bold">
                    {cert.issuer}
                  </div>
                </div>
                <div className="text-[10px] theme-text-muted mt-3 pt-2 border-t theme-border">
                  {cert.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
