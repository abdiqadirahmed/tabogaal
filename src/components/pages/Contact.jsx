import React from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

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

export default function Contact() {
  return (
    <section className="relative w-full overflow-hidden bg-black py-32">
      {/* Optional decorative background grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
      >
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
        <motion.h2
          className="text-3xl md:text-5xl font-light tracking-tight mb-4 text-center md:text-left"
          style={{ color: colors[50] }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Get In Touch
        </motion.h2>

        <motion.p
          className="mb-12 text-lg text-[#c8b4a0] text-center md:text-left"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          We'd love to hear from you. Whether you have a question or want to start a project,
          our inbox is always open.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left side: Contact Info */}
          <motion.div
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
          </motion.div>

          {/* Right side: Contact Form */}
          <motion.form
            className="grid gap-6 text-left"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-[#c8b4a0] mb-2">Name</label>
                <input
                  type="text"
                  required
                  className="w-full rounded-lg bg-[#1a1d18] border border-[#6b5545]/30 px-4 py-3 text-white placeholder-[#c8b4a0]/40 focus:outline-none focus:ring-2 focus:ring-[#6b5545]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm text-[#c8b4a0] mb-2">Email</label>
                <input
                  type="email"
                  required
                  className="w-full rounded-lg bg-[#1a1d18] border border-[#6b5545]/30 px-4 py-3 text-white placeholder-[#c8b4a0]/40 focus:outline-none focus:ring-2 focus:ring-[#6b5545]"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-[#c8b4a0] mb-2">Message</label>
              <textarea
                rows="5"
                required
                className="w-full rounded-lg bg-[#1a1d18] border border-[#6b5545]/30 px-4 py-3 text-white placeholder-[#c8b4a0]/40 focus:outline-none focus:ring-2 focus:ring-[#6b5545]"
                placeholder="Write your message..."
              ></textarea>
            </div>

            <div className="text-left">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#6b5545] px-6 py-3 text-white font-medium transition hover:bg-[#8a7060]"
              >
                <Send className="h-5 w-5" />
                Send Message
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
