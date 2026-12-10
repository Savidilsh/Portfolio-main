import React from "react";
import { researchAndExperience } from "../constants";
import { CheckCircleIcon, MapPinIcon, ExternalLinkIcon, GithubIcon } from "../components/Icons";

const Experience = () => {
  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest uppercase theme-accent-text mb-2">
            Academic & Embodied AI Research
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold theme-text-heading tracking-tight">
            Research Experience
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base theme-text-muted leading-relaxed">
            Conducting research in 3D scene-graph automation, Vision-Language Models, mobile manipulation, and long-horizon Vision-Language Navigation.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-10">
          {researchAndExperience.map((exp, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 md:p-10 rounded-3xl theme-card relative overflow-hidden"
            >
              {/* Top Accent Gradient Bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 via-cyan-400 to-indigo-500" />

              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full theme-accent-badge text-xs font-bold mb-3">
                    {exp.badge}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold theme-text-heading">
                    {exp.role}
                  </h3>
                  <div className="text-base sm:text-lg font-bold theme-accent-text mt-1">
                    {exp.organization}
                  </div>
                  <div className="text-xs sm:text-sm font-medium theme-text-muted mt-0.5">
                    Research Supervisor: <span className="theme-text-heading font-semibold">{exp.advisor}</span>
                  </div>
                </div>

                <div className="flex flex-wrap lg:flex-col lg:items-end gap-2 text-xs theme-text-muted">
                  <div className="px-3 py-1.5 rounded-full theme-subtle font-semibold">
                    {exp.period}
                  </div>
                  <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full theme-subtle">
                    <MapPinIcon className="size-3.5 theme-accent-text" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-6">
                <div className={exp.image ? "lg:col-span-8" : "lg:col-span-12"}>
                  {/* Research Description */}
                  <p className="text-sm sm:text-base theme-text-body leading-relaxed mb-6">
                    {exp.description}
                  </p>

                  {/* Bullet Points */}
                  <div className="space-y-3">
                    {exp.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-3">
                        <div className="mt-1 theme-accent-text shrink-0">
                          <CheckCircleIcon className="size-4" />
                        </div>
                        <p className="text-xs sm:text-sm theme-text-body leading-relaxed">
                          {pt}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {exp.image && (
                  <div className="lg:col-span-4">
                    <div className="rounded-2xl overflow-hidden border theme-border bg-slate-950/80 shadow-lg">
                      <img
                        src={exp.image}
                        alt={exp.role}
                        className="w-full h-auto object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Technologies Pills & Links */}
              <div className="pt-5 border-t theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 text-xs font-semibold rounded-full theme-subtle theme-accent-text"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {exp.links && exp.links.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {exp.links.map((lnk, lIdx) => (
                      <a
                        key={lIdx}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full theme-accent-badge text-xs font-bold hover:scale-[1.03] transition-transform"
                      >
                        {lnk.url.includes("github.com") ? (
                          <GithubIcon className="size-3.5" />
                        ) : (
                          <ExternalLinkIcon className="size-3.5" />
                        )}
                        <span>{lnk.label}</span>
                      </a>
                    ))}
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

export default Experience;
