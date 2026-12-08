import React from "react";
import { leadership } from "../constants";
import { UsersIcon } from "../components/Icons";

const Leadership = () => {
  return (
    <section id="leadership" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest uppercase theme-accent-text mb-2">
            Service & Community
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold theme-text-heading tracking-tight">
            Leadership & Volunteering
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base theme-text-muted leading-relaxed">
            Representing engineering batches, directing youth development projects, and organizing university-level technology initiatives.
          </p>
        </div>

        {/* Leadership Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {leadership.map((item, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl theme-card flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="p-2 rounded-xl theme-accent-badge group-hover:scale-105 transition-transform">
                    <UsersIcon className="size-4.5" />
                  </div>
                  <span className="text-xs font-semibold theme-text-muted">
                    {item.period}
                  </span>
                </div>

                <h3 className="text-lg font-bold theme-text-heading mb-1 group-hover:theme-accent-text transition-colors">
                  {item.role}
                </h3>
                <div className="text-xs font-bold theme-accent-text mb-3">
                  {item.organization}
                </div>
                <p className="text-xs sm:text-sm theme-text-body leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
