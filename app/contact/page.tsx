"use client";
import { useState } from "react";
import { Mail, MapPin, Phone, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, connect to an email service here
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-24">

      {/* Header */}
      <div className="mb-16 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">
          Get In Touch
        </p>
        <h1 className="mt-4 text-4xl font-light sm:text-6xl">Contact Us</h1>
      </div>

      <div className="grid gap-16 md:grid-cols-2">

        {/* Left — Info */}
        <div className="space-y-10">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-400 mb-6">
              We'd love to hear from you
            </p>
            <p className="text-neutral-600 leading-relaxed">
              Whether you have a question about an order, need styling advice,
              or just want to say hello — our team is here for you.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 rounded-full bg-neutral-100 p-2">
                <Mail className="h-4 w-4 text-neutral-500" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-neutral-400">Email</p>
                <p className="mt-1 text-sm text-neutral-700">hello@qiqistore.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 rounded-full bg-neutral-100 p-2">
                <Phone className="h-4 w-4 text-neutral-500" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-neutral-400">Phone</p>
                <p className="mt-1 text-sm text-neutral-700">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 rounded-full bg-neutral-100 p-2">
                <MapPin className="h-4 w-4 text-neutral-500" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-neutral-400">Studio</p>
                <p className="mt-1 text-sm text-neutral-700">
                  12 Artisan Lane, Bandra West<br />Mumbai, Maharashtra 400050
                </p>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="rounded-2xl bg-neutral-50 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-400 mb-4">
              Studio Hours
            </p>
            <div className="space-y-2 text-sm text-neutral-600">
              <div className="flex justify-between">
                <span>Monday — Friday</span>
                <span>10:00 AM — 7:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>11:00 AM — 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-neutral-400">Closed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right — Form */}
        <div>
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col items-center justify-center gap-6 text-center py-16"
              >
                <CheckCircle className="h-16 w-16 text-green-500" />
                <h2 className="text-2xl font-light">Message Sent!</h2>
                <p className="text-neutral-500">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
                  className="rounded-full border border-neutral-200 px-6 py-2 text-sm transition hover:border-black"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="space-y-6">
                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Priya Sharma"
                      className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none transition focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="priya@example.com"
                      className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none transition focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-widest text-neutral-400">
                      Message
                    </label>
                    <textarea
                      rows={6}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us how we can help..."
                      className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none transition focus:border-black resize-none"
                    />
                  </div>

                  <button
                    onClick={handleSubmit}
                    className="w-full rounded-full bg-black py-4 text-white transition hover:scale-[1.02]"
                  >
                    Send Message
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}