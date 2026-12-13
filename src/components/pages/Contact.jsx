import React, { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { CONTACT_API_URL } from "@/lib/api";

const colors = {
  50: "#f8f7f5",
  100: "#e6e1d7",
  200: "#c8b4a0",
  300: "#a89080",
  400: "#8a7060",
  500: "#6b5545",
  600: "#544237",
  700: "#3c4237",
  800: "#2a2e26",
  900: "#0d0d0c",
};

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      let data = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (res.ok && data.success) {
        setStatus("success");
        setForm(initialForm);
      } else {
        const firstError =
          data.errors
            ? Object.values(data.errors).flat().join(" ")
            : data.detail || data.message || "Something went wrong.";
        setErrorMsg(firstError);
        setStatus("error");
      }
    } catch {
      setErrorMsg("Could not reach the server. Please try again later.");
      setStatus("error");
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-black py-32">
      {/* Decorative background grid */}
      <svg className="absolute inset-0 h-full w-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="contact-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="rgba(200,180,160,0.05)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#contact-grid)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-4">
        <Motion.h2
          className="text-3xl md:text-5xl font-light tracking-tight mb-4 text-center md:text-left"
          style={{ color: colors[50] }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Get In Touch
        </Motion.h2>

        <Motion.p
          className="mb-12 text-lg text-[#c8b4a0] text-center md:text-left"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          We&apos;d love to hear from you. Whether you have a question or want to start a project,
          our inbox is always open.
        </Motion.p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left side: Contact Info */}
          <Motion.div
            className="space-y-6 text-[#c8b4a0]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div>
              <h3 className="text-xl font-semibold text-[#e6e1d7]">Email</h3>
              <p>info@tabogaal.com</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#e6e1d7]">Phone</h3>
              <p>+252 63 7919476</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#e6e1d7]">Support Email</h3>
              <p>support@tabogaal.com</p>
            </div>
          </Motion.div>

          {/* Right side: Contact Form */}
          <Motion.form
            className="grid gap-6 text-left"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            onSubmit={handleSubmit}
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-[#c8b4a0] mb-2" htmlFor="contact-name">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-lg bg-[#1a1d18] border border-[#6b5545]/30 px-4 py-3 text-white placeholder-[#c8b4a0]/40 focus:outline-none focus:ring-2 focus:ring-[#6b5545]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm text-[#c8b4a0] mb-2" htmlFor="contact-email">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-lg bg-[#1a1d18] border border-[#6b5545]/30 px-4 py-3 text-white placeholder-[#c8b4a0]/40 focus:outline-none focus:ring-2 focus:ring-[#6b5545]"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-[#c8b4a0] mb-2" htmlFor="contact-message">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                required
                value={form.message}
                onChange={handleChange}
                className="w-full rounded-lg bg-[#1a1d18] border border-[#6b5545]/30 px-4 py-3 text-white placeholder-[#c8b4a0]/40 focus:outline-none focus:ring-2 focus:ring-[#6b5545]"
                placeholder="Write your message..."
              />
            </div>

            {/* Status feedback */}
            <AnimatePresence>
              {status === "success" && (
                <Motion.div
                  key="success"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 rounded-lg bg-green-900/30 border border-green-700/40 px-4 py-3 text-green-400 text-sm"
                >
                  <CheckCircle className="h-4 w-4 shrink-0" />
                  Message received! We&apos;ll get back to you soon.
                </Motion.div>
              )}
              {status === "error" && (
                <Motion.div
                  key="error"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 rounded-lg bg-red-900/30 border border-red-700/40 px-4 py-3 text-red-400 text-sm"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {errorMsg}
                </Motion.div>
              )}
            </AnimatePresence>

            <div className="text-left">
              <button
                id="contact-submit"
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#6b5545] px-6 py-3 text-white font-medium transition hover:bg-[#8a7060] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Send Message
                  </>
                )}
              </button>
            </div>
          </Motion.form>
        </div>
      </div>
    </section>
  );
}
