import React, { useState } from "react";
import { personalInfo } from "../constants";
import { MailIcon, PhoneIcon, MapPinIcon, LinkedinIcon, GithubIcon, CheckCircleIcon } from "../components/Icons";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      formData.subject || `Portfolio Contact from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    setTimeout(() => {
      window.location.href = mailtoLink;
      setStatus("success");
    }, 600);
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest uppercase theme-accent-text mb-2">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold theme-text-heading tracking-tight">
            Contact & Connect
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base theme-text-muted leading-relaxed">
            Interested in collaborating on computer vision, robotics, or engineering research? Feel free to reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl theme-card">
              <h3 className="text-lg font-bold theme-text-heading mb-4">
                Direct Contact
              </h3>

              <div className="space-y-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3.5 p-3 rounded-xl theme-subtle hover:border-teal-500/40 transition-all theme-text-body group"
                >
                  <div className="p-2.5 rounded-lg theme-accent-badge group-hover:scale-110 transition-transform">
                    <MailIcon className="size-4" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-[11px] theme-text-muted uppercase font-bold">
                      Email
                    </div>
                    <div className="text-xs sm:text-sm font-semibold theme-text-heading truncate">
                      {personalInfo.email}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3.5 p-3 rounded-xl theme-subtle hover:border-teal-500/40 transition-all theme-text-body group"
                >
                  <div className="p-2.5 rounded-lg theme-accent-badge group-hover:scale-110 transition-transform">
                    <PhoneIcon className="size-4" />
                  </div>
                  <div>
                    <div className="text-[11px] theme-text-muted uppercase font-bold">
                      Phone / WhatsApp
                    </div>
                    <div className="text-xs sm:text-sm font-semibold theme-text-heading">
                      {personalInfo.phone}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3 rounded-xl theme-subtle theme-text-body">
                  <div className="p-2.5 rounded-lg theme-accent-badge">
                    <MapPinIcon className="size-4" />
                  </div>
                  <div>
                    <div className="text-[11px] theme-text-muted uppercase font-bold">
                      Location
                    </div>
                    <div className="text-xs sm:text-sm font-semibold theme-text-heading">
                      {personalInfo.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="p-6 rounded-2xl theme-card">
              <h3 className="text-xs font-bold uppercase tracking-wider theme-accent-text mb-3">
                Professional Profiles
              </h3>
              <div className="flex gap-3">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl theme-subtle hover:theme-accent-badge text-xs font-bold theme-text-heading transition-all"
                >
                  <LinkedinIcon className="size-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl theme-subtle hover:theme-accent-badge text-xs font-bold theme-text-heading transition-all"
                >
                  <GithubIcon className="size-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl theme-card">
              <h3 className="text-xl font-bold theme-text-heading mb-2">
                Send a Direct Message
              </h3>
              <p className="text-xs sm:text-sm theme-text-muted mb-6">
                Fill in your details below and I will get back to you as soon as possible.
              </p>

              {status === "success" && (
                <div className="p-4 mb-6 rounded-2xl theme-accent-badge flex items-center gap-3 text-xs sm:text-sm font-semibold">
                  <CheckCircleIcon className="size-5 theme-accent-text shrink-0" />
                  <span>Thank you! Your email client has been prepared with your message.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold theme-text-body mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Jane Doe"
                      className="w-full px-4 py-2.5 rounded-xl theme-input text-xs sm:text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold theme-text-body mb-1.5">
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className="w-full px-4 py-2.5 rounded-xl theme-input text-xs sm:text-sm transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold theme-text-body mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Research inquiry / Project collaboration"
                    className="w-full px-4 py-2.5 rounded-xl theme-input text-xs sm:text-sm transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold theme-text-body mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your research, role, or questions..."
                    className="w-full px-4 py-2.5 rounded-xl theme-input text-xs sm:text-sm transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-3 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md shadow-teal-500/20 hover:scale-[1.01] cursor-pointer"
                >
                  {status === "sending" ? "Preparing Message..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
