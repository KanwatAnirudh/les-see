import React, { useState } from "react";
import { Mail, Phone, ArrowUpRight, Copy, Check, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    services: ["Web Development"],
    message: "",
  });

  const [copied, setCopied] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const availableServices = [
    "Web Development",
    "Web Design",
    "Creative Interaction",
    "Full-Stack Apps",
    "UI / UX Design",
  ];

  const handleServiceToggle = (service) => {
    setFormData((prev) => {
      const exists = prev.services.includes(service);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== service)
          : [...prev.services, service],
      };
    });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("kanwatanirudh@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        organization: "",
        services: ["Web Development"],
        message: "",
      });
    }, 4000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#ff6a2b]/30 bg-[#ff6a2b]/10 text-[#ff6a2b] text-xs font-mono uppercase tracking-wider mb-4">
          <span className="w-2 h-2 rounded-full bg-[#ff6a2b] animate-ping" />
          Available for new projects
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-7xl font-light tracking-tight text-white">
          Wanna build something <br className="hidden sm:inline" />
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-[#ff6a2b]">
            together?
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Interactive Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* 01: Name */}
            <div className="group border-b border-white/10 focus-within:border-[#ff6a2b] transition-colors pb-4">
              <label
                htmlFor="name"
                className="flex items-center gap-3 text-sm text-zinc-400 font-mono tracking-wider mb-3"
              >
                <span className="text-[#ff6a2b]">01</span>
                <span>What's your name?</span>
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="John Doe *"
                className="w-full bg-transparent text-xl md:text-2xl text-white placeholder-zinc-600 focus:outline-none"
              />
            </div>

            {/* 02: Email */}
            <div className="group border-b border-white/10 focus-within:border-[#ff6a2b] transition-colors pb-4">
              <label
                htmlFor="email"
                className="flex items-center gap-3 text-sm text-zinc-400 font-mono tracking-wider mb-3"
              >
                <span className="text-[#ff6a2b]">02</span>
                <span>What's your email?</span>
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="john@example.com *"
                className="w-full bg-transparent text-xl md:text-2xl text-white placeholder-zinc-600 focus:outline-none"
              />
            </div>

            {/* 03: Organisation */}
            <div className="group border-b border-white/10 focus-within:border-[#ff6a2b] transition-colors pb-4">
              <label
                htmlFor="org"
                className="flex items-center gap-3 text-sm text-zinc-400 font-mono tracking-wider mb-3"
              >
                <span className="text-[#ff6a2b]">03</span>
                <span>What's the name of your organization?</span>
              </label>
              <input
                id="org"
                type="text"
                value={formData.organization}
                onChange={(e) =>
                  setFormData({ ...formData, organization: e.target.value })
                }
                placeholder="Company / Studio Ltd."
                className="w-full bg-transparent text-xl md:text-2xl text-white placeholder-zinc-600 focus:outline-none"
              />
            </div>

            {/* 04: Services */}
            <div className="border-b border-white/10 pb-6">
              <label className="flex items-center gap-3 text-sm text-zinc-400 font-mono tracking-wider mb-4">
                <span className="text-[#ff6a2b]">04</span>
                <span>What services are you looking for?</span>
              </label>
              <div className="flex flex-wrap gap-2.5">
                {availableServices.map((service) => {
                  const isSelected = formData.services.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => handleServiceToggle(service)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                        isSelected
                          ? "bg-[#ff6a2b] text-white border-[#ff6a2b] shadow-[0_0_20px_rgba(255,106,43,0.35)]"
                          : "bg-white/5 text-zinc-300 border-white/10 hover:border-white/20 hover:bg-white/10"
                      }`}
                    >
                      {service}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 05: Message */}
            <div className="group border-b border-white/10 focus-within:border-[#ff6a2b] transition-colors pb-4">
              <label
                htmlFor="message"
                className="flex items-center gap-3 text-sm text-zinc-400 font-mono tracking-wider mb-3"
              >
                <span className="text-[#ff6a2b]">05</span>
                <span>Your message</span>
              </label>
              <textarea
                id="message"
                rows={3}
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Hello Anirudh, I'd like to talk about..."
                className="w-full bg-transparent text-xl md:text-2xl text-white placeholder-zinc-600 focus:outline-none resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4 flex items-center justify-between">
              <button
                type="submit"
                disabled={isSubmitted}
                className="group relative inline-flex items-center gap-3 px-8 py-5 rounded-full bg-gradient-to-r from-[#ff6a2b] to-[#ff8548] text-white font-semibold text-lg tracking-wide shadow-[0_0_30px_rgba(255,106,43,0.3)] hover:shadow-[0_0_50px_rgba(255,106,43,0.55)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-80"
              >
                <span>{isSubmitted ? "MESSAGE SENT!" : "SEND IT !!"}</span>
                {isSubmitted ? (
                  <Check className="w-5 h-5 text-white" />
                ) : (
                  <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                )}
              </button>

              {isSubmitted && (
                <p className="text-sm font-mono text-[#ff6a2b] animate-pulse">
                  Thanks for reaching out! I'll reply soon.
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Right Column: Contact Details & Socials */}
        <div className="lg:col-span-5 flex flex-col gap-8 lg:pl-10">
          {/* Contact Details Card */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-sm">
            <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-400 mb-6">
              Contact Details
            </h3>

            <div className="space-y-6">
              {/* Email */}
              <div>
                <p className="text-xs text-zinc-400 uppercase font-mono mb-1">Email</p>
                <div className="flex items-center justify-between group">
                  <a
                    href="mailto:kanwatanirudh@gmail.com"
                    className="text-lg md:text-xl text-white hover:text-[#ff6a2b] transition-colors break-all"
                  >
                    kanwatanirudh@gmail.com
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copy email to clipboard"
                    className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#ff6a2b]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div>
                <p className="text-xs text-zinc-400 uppercase font-mono mb-1">Phone</p>
                <a
                  href="tel:+918233881373"
                  className="inline-flex items-center gap-2 text-lg md:text-xl text-white hover:text-[#ff6a2b] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#ff6a2b]" />
                  <span>+91 8233881373</span>
                </a>
              </div>

              {/* Location */}
              <div>
                <p className="text-xs text-zinc-400 uppercase font-mono mb-1">Location</p>
                <p className="text-zinc-300">India • Available Worldwide (UTC+5:30)</p>
              </div>
            </div>
          </div>

          {/* Socials Card */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-sm">
            <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-400 mb-6">
              Socials
            </h3>

            <div className="flex flex-col gap-4">
              <a
                href="https://www.linkedin.com/in/anirudh-kanwat-12822832a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.06] hover:border-[#ff6a2b]/40 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 text-zinc-400 group-hover:text-[#ff6a2b] transition-colors"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  <span className="font-medium text-white group-hover:text-[#ff6a2b] transition-colors">
                    LinkedIn
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#ff6a2b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <a
                href="https://github.com/KanwatAnirudh"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.06] hover:border-[#ff6a2b]/40 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 text-zinc-400 group-hover:text-[#ff6a2b] transition-colors"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                  <span className="font-medium text-white group-hover:text-[#ff6a2b] transition-colors">
                    GitHub
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#ff6a2b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
