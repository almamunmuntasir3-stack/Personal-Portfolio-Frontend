"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { contactFormSchema, type ContactFormValues } from "@/lib/contact-schema";
import { siteConfig, currentAvailability } from "@/data/site";
import { cn } from "@/lib/utils";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

type SubmitState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

const inputClasses =
  "w-full rounded-2xl border border-stone-200 bg-white px-4.5 py-3.5 text-[0.95rem] text-stone-900 shadow-sm transition-all placeholder:text-stone-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 focus:outline-none dark:border-stone-800 dark:bg-stone-900 dark:text-white dark:placeholder:text-stone-500";

export function Contact() {
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onBlur",
  });

  // Pre-fill the subject when arriving from a service card's CTA.
  useEffect(() => {
    try {
      const subject = window.sessionStorage.getItem("mc-contact-subject");
      if (subject) {
        setValue("subject", subject);
        window.sessionStorage.removeItem("mc-contact-subject");
      }
    } catch {
      /* storage unavailable — ignore */
    }
  }, [setValue]);

  async function onSubmit(values: ContactFormValues) {
    setSubmitState({ status: "idle" });
    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data: unknown = await res.json().catch(() => null);
      if (!res.ok) {
        const message =
          data && typeof data === "object" && "message" in data && typeof data.message === "string"
            ? data.message
            : "Something went wrong sending your message. Please try again.";
        throw new Error(message);
      }
      setSubmitState({ status: "success" });
      reset();
    } catch (err) {
      setSubmitState({
        status: "error",
        message:
          err instanceof TypeError
            ? "Could not reach the contact server. Please try again in a moment — if the problem persists, the server may be temporarily unavailable."
            : err instanceof Error && err.message
              ? err.message
              : "Could not reach the server. Please check your connection and try again.",
      });
    }
  }

  const contactCards = [
    {
      icon: Mail,
      label: "Email me at",
      value: siteConfig.contact.email,
      note: "Replies usually within a day",
      href: `mailto:${siteConfig.contact.email}`,
    },
    {
      icon: Phone,
      label: "Call or WhatsApp",
      value: siteConfig.contact.phone,
      note: "Tap to call",
      href: `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: siteConfig.contact.location,
      note: "Working with clients everywhere",
      href: undefined,
    },
  ];

  const fieldError = (message?: string) =>
    message ? <p className="mt-1.5 text-sm text-red-600 dark:text-red-400" role="alert">{message}</p> : null;

  const inputClassWithError = (hasError: boolean) =>
    cn(inputClasses, hasError && "border-red-400 focus:border-red-500 focus:ring-red-500/15 dark:border-red-500/60");

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-brand-300/20 blur-[130px] dark:bg-brand-500/10"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let&apos;s build something"
          highlight="great together"
          description="Have a project in mind, a question, or just want to say hello? Send a message — I usually reply within a day."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Info column */}
          <Reveal>
            <div className="space-y-4">
              {contactCards.map((card) => {
                const Wrapper = card.href ? "a" : "div";
                return (
                  <Wrapper
                    key={card.label}
                    {...(card.href ? { href: card.href } : {})}
                    className="group flex items-center gap-4 rounded-3xl border border-stone-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft dark:border-stone-800 dark:bg-stone-900/60 dark:hover:border-brand-500/50"
                  >
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-amber-400 text-white shadow-glow transition-transform duration-300 group-hover:scale-110">
                      <card.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[0.7rem] tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
                        {card.label}
                      </span>
                      <span className="block truncate font-display text-base font-bold text-stone-900 sm:text-lg dark:text-white">
                        {card.value}
                      </span>
                      <span className="block text-xs text-stone-400 dark:text-stone-500">{card.note}</span>
                    </span>
                  </Wrapper>
                );
              })}
            </div>

            <div
              className="mt-4 flex items-center gap-3.5 rounded-3xl border border-stone-200/80 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900/60"
              role="status"
              aria-label={`Availability: ${currentAvailability.label}. ${currentAvailability.description}`}
            >
              <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
                {currentAvailability.pulse && (
                  <span className={cn("absolute inline-flex h-full w-full animate-ping rounded-full opacity-60", currentAvailability.dotClass)} />
                )}
                <span className={cn("relative inline-flex h-3 w-3 rounded-full", currentAvailability.dotClass)} />
              </span>
              <span>
                <span className="block font-display text-base font-bold text-stone-900 dark:text-white">
                  {currentAvailability.label}
                </span>
                <span className="block text-sm text-stone-500 dark:text-stone-400">{currentAvailability.description}</span>
              </span>
            </div>

            <div className="mt-4 rounded-3xl border border-stone-200/80 bg-cream/70 p-6 dark:border-stone-800 dark:bg-stone-900/40">
              <h3 className="font-display text-lg font-bold text-stone-900 dark:text-white">Follow my work</h3>
              <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-300">
                Find me on the platforms below as new projects are published.
              </p>
              <SocialLinks className="mt-4" />
            </div>
          </Reveal>

          {/* Form column */}
          <Reveal delay={0.1}>
            <div className="relative rounded-[2rem] border border-stone-200/80 bg-white p-7 shadow-soft sm:p-9 dark:border-stone-800 dark:bg-stone-900/70">
              {submitState.status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex min-h-[26rem] flex-col items-center justify-center text-center"
                  role="status"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-500/10 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <CheckCircle2 className="h-10 w-10" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold text-stone-900 dark:text-white">
                    Message sent successfully
                  </h3>
                  <p className="mt-2 max-w-sm text-stone-600 dark:text-stone-300">
                    Thank you for reaching out — your message has reached my inbox. I&apos;ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitState({ status: "idle" })}
                    className="mt-7 rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-800 transition-all hover:border-brand-500 hover:text-brand-700 dark:border-stone-700 dark:text-stone-100 dark:hover:border-brand-400 dark:hover:text-brand-300"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-stone-800 dark:text-stone-100">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your Name"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        className={inputClassWithError(!!errors.name)}
                        {...register("name")}
                      />
                      <span id="contact-name-error">{fieldError(errors.name?.message)}</span>
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-stone-800 dark:text-stone-100">
                        Email address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        placeholder="Your Email"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        className={inputClassWithError(!!errors.email)}
                        {...register("email")}
                      />
                      <span id="contact-email-error">{fieldError(errors.email?.message)}</span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-semibold text-stone-800 dark:text-stone-100">
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="New website project"
                      aria-invalid={!!errors.subject}
                      aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                      className={inputClassWithError(!!errors.subject)}
                      {...register("subject")}
                    />
                    <span id="contact-subject-error">{fieldError(errors.subject?.message)}</span>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-stone-800 dark:text-stone-100">
                      Your message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={6}
                      placeholder="Tell me about your project, timeline, and anything else that matters…"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      className={cn(inputClassWithError(!!errors.message), "resize-y")}
                      {...register("message")}
                    />
                    <span id="contact-message-error">{fieldError(errors.message?.message)}</span>
                  </div>

                  {/* Honeypot field — hidden from humans, traps simple bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
                  </div>

                  {submitState.status === "error" && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold">Couldn&apos;t send your message.</strong> {submitState.message}
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-4 text-base font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending…
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-stone-400 dark:text-stone-500">
                    Your details are only used to reply to this message. Spam-protected and rate-limited.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
