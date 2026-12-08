import React, { useState } from "react";
import { projects } from "../constants";
import { GithubIcon, CloseIcon, CheckCircleIcon, ExternalLinkIcon } from "../components/Icons";

const categories = [
  "All",
  "Robotics & Autonomy",
  "Robotics & Hardware",
  "Computer Vision",
  "AI & Agents",
  "Embedded & IoT",
];

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeModalProject, setActiveModalProject] = useState(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-bold tracking-widest uppercase theme-accent-text mb-2">
            Selected Works
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold theme-text-heading tracking-tight">
            Featured Projects
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base theme-text-muted leading-relaxed">
            Autonomous mobile robots, computer vision pipelines, deep learning models, and embedded systems engineered from the ground up with verifiable codebases.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? "bg-teal-500 text-slate-950 shadow-md shadow-teal-500/20 scale-105"
                  : "theme-surface theme-text-muted hover:theme-text-heading"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl theme-card group overflow-hidden"
            >
              {/* Optional Project Thumbnail */}
              {project.images && project.images.length > 0 ? (
                <div className="relative h-48 w-full overflow-hidden bg-slate-950 border-b theme-border">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold theme-accent-badge backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                  {project.featured && (
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold theme-secondary-badge backdrop-blur-md">
                        ★ Featured
                      </span>
                    </div>
                  )}
                </div>
              ) : null}

              <div className="p-6">
                {/* Metadata when no image */}
                {(!project.images || project.images.length === 0) && (
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold theme-accent-badge">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold theme-secondary-badge">
                        ★ Featured
                      </span>
                    )}
                  </div>
                )}

                {/* Project Title */}
                <h3 className="text-xl font-bold theme-text-heading mb-3 group-hover:theme-accent-text transition-colors">
                  {project.title}
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm theme-text-muted leading-relaxed mb-5">
                  {project.summary}
                </p>

                {/* Key Points */}
                <ul className="space-y-2 mb-6">
                  {project.points.slice(0, 2).map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2 text-xs theme-text-body">
                      <span className="theme-accent-text mt-0.5 font-bold">▪</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {/* Secondary Links if any */}
                {project.secondaryLinks && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.secondaryLinks.map((sLink, sIdx) => (
                      <a
                        key={sIdx}
                        href={sLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-medium theme-accent-text hover:underline"
                      >
                        <span>{sLink.label}</span>
                        <ExternalLinkIcon className="size-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6 pt-0">
                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t theme-border">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 text-[10px] font-semibold rounded-full theme-subtle theme-text-body"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Card Actions */}
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveModalProject(project)}
                    className="text-xs font-bold theme-accent-text hover:underline transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Read Architecture</span>
                    <span>→</span>
                  </button>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full theme-subtle theme-text-body hover:theme-accent-text transition-all"
                    aria-label={`View ${project.title} on GitHub`}
                    title="View GitHub Repository"
                  >
                    <GithubIcon className="size-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Project Detail Modal */}
        {activeModalProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fadeIn"
            onClick={() => setActiveModalProject(null)}
          >
            <div
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl theme-elevated p-6 sm:p-8 shadow-2xl theme-text-heading"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="absolute top-5 right-5 p-2 rounded-full theme-text-muted hover:theme-text-heading theme-subtle transition-all cursor-pointer"
                aria-label="Close modal"
              >
                <CloseIcon className="size-5" />
              </button>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold theme-accent-badge mb-3">
                {activeModalProject.category}
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold mb-4">
                {activeModalProject.title}
              </h3>

              {/* Gallery images inside modal if present */}
              {activeModalProject.images && activeModalProject.images.length > 0 && (
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {activeModalProject.images.map((imgSrc, iIdx) => (
                    <div key={iIdx} className="rounded-xl overflow-hidden border theme-border">
                      <img src={imgSrc} alt="Project detail" className="w-full h-36 object-cover" />
                    </div>
                  ))}
                </div>
              )}

              <p className="text-sm sm:text-base theme-text-body leading-relaxed mb-6">
                {activeModalProject.description}
              </p>

              <h4 className="text-sm font-bold uppercase tracking-wider theme-accent-text mb-3">
                Key Engineering Highlights
              </h4>
              <ul className="space-y-3 mb-6">
                {activeModalProject.points.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircleIcon className="size-4 theme-accent-text shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm theme-text-body leading-relaxed">
                      {pt}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Associated Code Repositories */}
              <h4 className="text-sm font-bold uppercase tracking-wider theme-accent-text mb-3">
                Repository Links
              </h4>
              <div className="flex flex-wrap gap-2 mb-6">
                <a
                  href={activeModalProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl theme-subtle theme-text-heading text-xs font-semibold hover:border-teal-500/50"
                >
                  <GithubIcon className="size-3.5" />
                  <span>Main Repository</span>
                </a>
                {activeModalProject.secondaryLinks?.map((sLink, sIdx) => (
                  <a
                    key={sIdx}
                    href={sLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl theme-subtle theme-text-muted hover:theme-text-heading text-xs font-medium"
                  >
                    <span>{sLink.label}</span>
                    <ExternalLinkIcon className="size-3" />
                  </a>
                ))}
              </div>

              <h4 className="text-sm font-bold uppercase tracking-wider theme-accent-text mb-3">
                Technologies & Tools
              </h4>
              <div className="flex flex-wrap gap-2 mb-8">
                {activeModalProject.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-xs font-semibold rounded-full theme-subtle theme-accent-text"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t theme-border">
                <button
                  type="button"
                  onClick={() => setActiveModalProject(null)}
                  className="px-5 py-2 rounded-full text-xs font-semibold theme-text-body hover:theme-subtle transition-colors cursor-pointer"
                >
                  Close
                </button>
                <a
                  href={activeModalProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 transition-all shadow-md shadow-teal-500/20"
                >
                  <GithubIcon className="size-4" />
                  <span>Open GitHub Code</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
