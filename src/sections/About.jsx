import React from "react";
import { personalInfo } from "../constants";
import { EyeIcon, BotIcon, CpuIcon, BookOpenIcon } from "../components/Icons";

const pillars = [
  {
    icon: EyeIcon,
    title: "Computer Vision & VLMs",
    description:
      "Developing visual reasoning models, Vision-Language Navigation (VLN), object segmentation, and real-time inference pipelines.",
    skills: ["VLMs", "Visual Reasoning", "Object Detection", "OpenCV", "PyTorch"],
  },
  {
    icon: BotIcon,
    title: "Robotics & Autonomy",
    description:
      "Building mobile autonomous platforms with SLAM in C++, LiDAR sensing, motion control, and multi-sensor navigation.",
    skills: ["SLAM in C++", "LiDAR", "State Estimation", "Odometry", "Motion Control"],
  },
  {
    icon: BookOpenIcon,
    title: "AI, ML & Agentic Systems",
    description:
      "Fine-tuning LLMs (LoRA/PEFT 4-bit), building autonomous desktop agents with Ollama/Llama 3.2, and training CNNs.",
    skills: ["LoRA / PEFT", "LLM Agents", "CNNs", "TensorFlow", "Quantization"],
  },
  {
    icon: CpuIcon,
    title: "Embedded Systems & IoT",
    description:
      "Architecting microcontroller solutions (ESP32, STM32, Arduino), telemetry protocols (MQTT), sensor fusion, and CAD design.",
    skills: ["ESP32 / Embedded C", "MQTT", "Sensors", "SolidWorks", "PCB Design"],
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest uppercase theme-accent-text mb-2">
            Engineering Background
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold theme-text-heading tracking-tight">
            About Me
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base theme-text-muted leading-relaxed">
            {personalInfo.summary}
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl theme-card group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl theme-accent-badge group-hover:scale-110 transition-transform">
                    <Icon className="size-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold theme-text-heading mb-2 group-hover:theme-accent-text transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm theme-text-body leading-relaxed mb-4">
                      {pillar.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {pillar.skills.map((skill, sIdx) => (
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
              </div>
            );
          })}
        </div>

        {/* Academic Highlight Banner */}
        <div className="p-6 sm:p-8 rounded-2xl theme-card border-l-4 border-l-teal-500">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-center md:text-left">
            <div className="md:col-span-2">
              <span className="text-xs font-bold theme-accent-text tracking-wider uppercase">
                Academic Rigor & Leadership
              </span>
              <h3 className="text-xl sm:text-2xl font-bold theme-text-heading mt-1 mb-2">
                University of Moratuwa · Top Academic Tier
              </h3>
              <p className="text-xs sm:text-sm theme-text-muted leading-relaxed">
                Maintaining a Cumulative GPA of 3.84/4.00 with Dean's List honors across Semesters 1, 2, 3, and 6 while serving as Batch Representative (Sem 4–7) and E-Club HR Pillar Head (Term 2026/27).
              </p>
            </div>
            <div className="flex flex-col sm:flex-row md:flex-col gap-2 justify-center items-center md:items-end">
              <a
                href="#competitions"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400 transition-all shadow-sm"
              >
                <span>View Competition Wins 🏆</span>
              </a>
              <a
                href="#education"
                className="inline-flex items-center gap-1.5 text-xs theme-text-muted hover:theme-accent-text font-medium transition-colors"
              >
                <span>Academic Record & Coursework →</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
