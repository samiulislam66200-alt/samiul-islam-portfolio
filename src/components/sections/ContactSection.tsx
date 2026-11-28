"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { contactData, type ContactChannel } from "@/data";
import { GlowCard, Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

function ChannelIcon({ icon }: { icon: ContactChannel["icon"] }) {
  switch (icon) {
    case "mail":
      return <Mail className="h-4 w-4 text-blue-400" />;
    case "github":
      return <GitHubIcon className="h-4 w-4 text-purple-400" />;
    case "linkedin":
      return <LinkedInIcon className="h-4 w-4 text-cyan-400" />;
    default:
      return <Globe className="h-4 w-4 text-blue-300" />;
  }
}

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const resetFeedbackIfNeeded = () => {
    if (status === "success" || status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Please fill out your name, email address, and message.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok) {
        setStatus("error");
        setFeedback(
          data?.error ||
            "Unable to send your message right now. Please try again later."
        );
        return;
      }

      setStatus("success");
      setFeedback("Message sent! Thank you for reaching out.");
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your message. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-20 pb-28 sm:px-6 lg:px-8"
    >
      <SectionHeading
        index="06"
        eyebrow={contactData.eyebrow}
        title={contactData.title}
        description={contactData.description}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Direct Channels */}
        <Reveal className="flex flex-col gap-5 lg:col-span-5">
          <GlowCard accent="blue" className="p-6">
            {contactData.location ? (
              <div className="mb-5 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
                <MapPin className="h-4 w-4 text-purple-400" />
                <span>{contactData.location}</span>
              </div>
            ) : null}

            <div className="space-y-3">
              {contactData.channels.map((channel) => (
                <div
                  key={channel.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#050814]/80 p-3.5 transition hover:border-blue-500/40"
                >
                  <a
                    href={channel.href}
                    target={channel.icon === "mail" ? undefined : "_blank"}
                    rel={
                      channel.icon === "mail" ? undefined : "noopener noreferrer"
                    }
                    className="flex min-w-0 flex-1 items-center gap-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900">
                      <ChannelIcon icon={channel.icon} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                        {channel.label}
                      </p>
                      <p className="truncate text-sm font-medium text-slate-200">
                        {channel.value}
                      </p>
                    </div>
                  </a>

                  {channel.copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(channel.id, channel.value)}
                      aria-label={
                        copiedId === channel.id
                          ? `${channel.label} copied`
                          : `Copy ${channel.label}`
                      }
                      className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-2.5 text-slate-400 transition hover:border-blue-500/40 hover:text-white"
                    >
                      {copiedId === channel.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-cyan-400" />
                          <span className="font-mono text-[11px] text-cyan-300">
                            Copied
                          </span>
                        </>
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {contactData.responseNote ? (
              <p className="mt-5 font-mono text-xs text-slate-500">
                {contactData.responseNote}
              </p>
            ) : null}
          </GlowCard>
        </Reveal>

        {/* Right: Interactive Message Composer */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <GlowCard accent="purple" className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Honeypot field for spam protection (hidden from users) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-mono uppercase tracking-wider text-slate-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      resetFeedbackIfNeeded();
                    }}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-800 bg-[#050814] px-4 py-3 text-sm text-slate-100 placeholder-slate-600 transition focus:border-blue-500/60 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-mono uppercase tracking-wider text-slate-400"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      resetFeedbackIfNeeded();
                    }}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl border border-slate-800 bg-[#050814] px-4 py-3 text-sm text-slate-100 placeholder-slate-600 transition focus:border-purple-500/60 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-mono uppercase tracking-wider text-slate-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  minLength={5}
                  maxLength={5000}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    resetFeedbackIfNeeded();
                  }}
                  placeholder="Tell me about your project, role, or idea..."
                  className="w-full resize-none rounded-xl border border-slate-800 bg-[#050814] px-4 py-3 text-sm text-slate-100 placeholder-slate-600 transition focus:border-blue-500/60 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:from-blue-500 hover:to-purple-500 focus:outline-none focus:ring-2 focus:ring-blue-400/50 disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {status === "success" && feedback ? (
                  <span
                    role="status"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{feedback}</span>
                  </span>
                ) : null}

                {status === "error" && feedback ? (
                  <span
                    role="alert"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-400"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{feedback}</span>
                  </span>
                ) : null}
              </div>
            </form>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
