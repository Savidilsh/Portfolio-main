import React from "react";
import { publications } from "../constants";
import { BookOpenIcon, ExternalLinkIcon, CheckCircleIcon } from "../components/Icons";

const Publications = () => {
  return (
    <section id="publications" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest uppercase theme-accent-text mb-2">
            Scholarly Output
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold theme-text-heading tracking-tight">
            Publications & Preprints
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base theme-text-muted leading-relaxed">
            Peer-reviewed conference papers and arXiv preprints in referring expression segmentation, multimodal vision, and selective activity recognition.
          </p>
        </div>

        {/* Publications List */}
        <div className="space-y-8 max-w-5xl mx-auto">
          {publications.map((pub) => (
            <article
              key={pub.id}
              className="theme-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {pub.image && (
                <div className="lg:col-span-4 bg-slate-950/80 border-b lg:border-b-0 lg:border-r theme-border flex items-center justify-center p-4">
                  <img
                    src={pub.image}
                    alt={pub.title}
                    className="w-full h-52 lg:h-full object-cover rounded-2xl"
                    loading="lazy"
                  />
                </div>
              )}

              <div className={`${pub.image ? "lg:col-span-8" : "lg:col-span-12"} p-6 sm:p-8 flex flex-col justify-between`}>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-bold theme-accent-badge">
                      {pub.badge}
                    </span>
                    <span className="text-xs font-semibold theme-text-muted">
                      {pub.venue}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold theme-text-heading mb-2 leading-snug">
                    {pub.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-medium theme-accent-text mb-4">
                    {pub.authors}
                  </p>

                  <p className="text-xs sm:text-sm theme-text-body leading-relaxed mb-5">
                    {pub.summary}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {pub.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm theme-text-body">
                        <CheckCircleIcon className="size-4 theme-accent-text shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t theme-border flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {pub.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 text-[11px] font-semibold rounded-full theme-subtle theme-text-body"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {pub.links.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full theme-accent-badge text-xs font-bold hover:scale-[1.03] transition-transform"
                      >
                        <BookOpenIcon className="size-3.5" />
                        <span>{link.label}</span>
                        <ExternalLinkIcon className="size-3" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;
