"use client";

import React, { useState } from "react";
import { SITE_INFO } from "@/data/siteData";
import { Sparkles, Send, Mail, Phone, MapPin, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    fbq?: (...args: any[]) => void;
  }
}

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Performance Marketing",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Client-side validation
    if (!formData.name.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setErrorMsg("Please enter a valid work email address.");
      return;
    }
    if (!formData.message.trim()) {
      setErrorMsg("Please include a message outlining your project goals.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit lead inquiry.");
      }

      // Trigger Analytics Conversion Events
      if (typeof window !== "undefined") {
        if (window.gtag) {
          window.gtag("event", "form_submit", {
            event_category: "Lead Generation",
            event_label: formData.service,
          });
        }
        if (window.fbq) {
          window.fbq("track", "Lead", {
            content_name: formData.service,
          });
        }
      }

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "Performance Marketing",
        message: "",
      });
    } catch (err: any) {
      console.error("Submission error:", err);
      setErrorMsg(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-32 bg-[#f8f6ff] relative overflow-hidden border-t border-purple-200/50">
      {/* Background Radial Lighting */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-200/40 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 border border-purple-300 text-xs font-mono font-bold text-purple-800">
                <Sparkles className="w-4 h-4 text-purple-600" /> LET'S BUILD TOGETHER
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-[#1e1b4b] leading-tight">
                Ready to Scale Your Brand to the <br />
                <span className="text-gradient">Next Level?</span>
              </h2>
              <p className="text-base text-[#475569] font-normal leading-relaxed">
                Whether you need a high-ROI performance campaign, an interactive web platform, or viral reel content, we are here to partner with you.
              </p>
            </div>

            {/* Direct Contact Detail Cards */}
            <div className="space-y-4 pt-4">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="glass-panel p-5 rounded-2xl border border-purple-200 flex items-center gap-4 hover:border-purple-400 transition-all bg-white/90 shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-700 shadow-sm">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-mono text-purple-700 font-bold uppercase">Direct Email</p>
                  <p className="text-base font-bold font-display text-[#1e1b4b]">{SITE_INFO.email}</p>
                </div>
              </a>

              <a
                href={`tel:${SITE_INFO.rawPhone}`}
                className="glass-panel p-5 rounded-2xl border border-purple-200 flex items-center gap-4 hover:border-purple-400 transition-all bg-white/90 shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-700 shadow-sm">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-mono text-purple-700 font-bold uppercase">Phone Consultation</p>
                  <p className="text-base font-bold font-display text-[#1e1b4b]">{SITE_INFO.phone}</p>
                </div>
              </a>

              <div className="glass-panel p-5 rounded-2xl border border-purple-200 flex items-center gap-4 bg-white/90 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-purple-100 border border-purple-300 flex items-center justify-center text-purple-700 shadow-sm">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-mono text-purple-700 font-bold uppercase">Agency Headquarters</p>
                  <p className="text-base font-bold font-display text-[#1e1b4b]">{SITE_INFO.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-purple-200/80 shadow-xl bg-white/95 relative overflow-hidden">
              {submitted ? (
                <div className="py-16 text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-600 mx-auto shadow-md">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-extrabold font-display text-[#1e1b4b]">Strategy Session Booked!</h3>
                  <p className="text-base text-[#475569] max-w-md mx-auto">
                    Thank you for reaching out! Founder Priyansh Dixit will review your brand details and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-8 py-3 rounded-full bg-purple-700 text-white font-semibold text-sm shadow-md"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-2xl font-bold font-display text-[#1e1b4b] mb-4">Book Your Growth Audit</h3>

                  {errorMsg && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-mono font-bold text-[#1e1b4b] uppercase">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3.5 rounded-xl bg-purple-50/60 border border-purple-200 text-[#1e1b4b] placeholder-[#948ab5] focus:outline-none focus:border-purple-500 font-sans text-sm"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono font-bold text-[#1e1b4b] uppercase">Work Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-purple-50/60 border border-purple-200 text-[#1e1b4b] placeholder-[#948ab5] focus:outline-none focus:border-purple-500 font-sans text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-mono font-bold text-[#1e1b4b] uppercase">Phone Number</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 88587 66014"
                        className="w-full px-4 py-3.5 rounded-xl bg-purple-50/60 border border-purple-200 text-[#1e1b4b] placeholder-[#948ab5] focus:outline-none focus:border-purple-500 font-sans text-sm"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono font-bold text-[#1e1b4b] uppercase">Primary Interest</label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-purple-50/60 border border-purple-200 text-[#1e1b4b] focus:outline-none focus:border-purple-500 font-sans text-sm"
                      >
                        <option value="Performance Marketing">Performance Marketing</option>
                        <option value="Branding & Design">Branding & Design</option>
                        <option value="Web Development">Web Development</option>
                        <option value="SEO Strategy">SEO Strategy</option>
                        <option value="Content & Reels">Content & Reels</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono font-bold text-[#1e1b4b] uppercase">Project Vision / Message *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your brand goals, target monthly revenue, and timeline..."
                      className="w-full px-4 py-3.5 rounded-xl bg-purple-50/60 border border-purple-200 text-[#1e1b4b] placeholder-[#948ab5] focus:outline-none focus:border-purple-500 font-sans text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    data-cta="submit-growth-audit"
                    className="w-full py-4 rounded-full bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 text-white font-semibold text-base flex items-center justify-center gap-2 hover:shadow-[0_0_35px_rgba(124,58,237,0.5)] transition-all glow-btn shadow-md disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Submitting Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Strategic Proposal Request</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
