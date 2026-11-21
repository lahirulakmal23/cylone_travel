"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { Mail, Phone, MapPin, Send, CheckCircle2, Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

// ─── Types ────────────────────────────────────────────────────────────────────
interface ContactFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof ContactFormValues, string>>;

// ─── Static data ──────────────────────────────────────────────────────────────
const CONTACT_INFO = [
  {
    id: "email",
    icon: Mail,
    title: "Quick Email",
    lines: ["info@travelsrilanka.com", "support@travelsrilanka.com"],
  },
  {
    id: "phone",
    icon: Phone,
    title: "Phone & WhatsApp",
    lines: ["+94 11 234 5678", "+94 77 987 6543"],
  },
  {
    id: "address",
    icon: MapPin,
    title: "Colombo Office",
    lines: ["123 Galle Road, Colombo 03", "Sri Lanka"],
  },
];

const INITIAL_VALUES: ContactFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

// ─── Validation ───────────────────────────────────────────────────────────────
function validateContactForm(values: ContactFormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.firstName.trim()) errors.firstName = "First name is required.";
  if (!values.lastName.trim()) errors.lastName = "Last name is required.";
  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.subject.trim()) errors.subject = "Subject is required.";
  if (!values.message.trim()) errors.message = "Message is required.";

  return errors;
}

// ─── Field component ──────────────────────────────────────────────────────────
interface FieldProps {
  label: string;
  id: keyof ContactFormValues;
  type?: string;
  placeholder?: string;
  error?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  textarea?: boolean;
}

function Field({ label, id, type = "text", placeholder, error, value, onChange, textarea }: FieldProps) {
  const errorId = `${id}-error`;
  const sharedClass = [
    "w-full rounded-xl border bg-gray-50 px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 outline-none transition-all duration-200 focus:bg-white focus:ring-2",
    error
      ? "border-red-300 focus:ring-red-400"
      : "border-gray-200 focus:ring-teal-500 focus:border-teal-500",
  ].join(" ");

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-bold uppercase tracking-wider text-gray-700">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={id}
          rows={5}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={sharedClass}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={sharedClass}
        />
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-semibold text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted(true);
    setValues(INITIAL_VALUES);
  }

  return (
    <main className="min-h-screen bg-gray-50/70 font-sans flex flex-col justify-between">
      <Navbar />

      {/* ── Hero Banner ───────────────────────────────────────────────────── */}
      <section className="relative min-h-[340px] overflow-hidden md:min-h-[400px]">
        <Image
          src="/images/contact.jpg"
          alt="Contact Ceylon Travel"
          fill
          sizes="100vw"
          className="object-cover brightness-[0.5]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60" />
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start px-4 pb-12 pt-36 text-left sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-teal-300/40 bg-teal-900/40 backdrop-blur-md px-4 py-1 text-xs font-semibold uppercase tracking-widest text-teal-300"
          >
            <Sparkles size={13} />
            <span>Write To Our Travel Specialists</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-extrabold text-white sm:text-4xl md:text-5xl tracking-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Get In Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-3 max-w-xl text-sm text-gray-200 sm:text-base"
          >
            Have questions about a custom itinerary or ready to plan your Sri Lankan getaway? We are here to guide you.
          </motion.p>
        </div>
      </section>

      {/* ── Main content ──────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_440px]">
          {/* ── Left — Contact form ─────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl bg-white p-6 shadow-sm border border-gray-100 sm:p-10"
          >
            <h2
              className="text-2xl sm:text-3xl font-extrabold text-gray-900"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Let&apos;s Start Your Journey
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Fill out the form below and our Sri Lanka travel team will respond within 24 hours.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 rounded-xl bg-teal-50 border border-teal-200 p-8 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-teal-100 text-teal-700 shadow-xs">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="text-lg font-bold text-teal-900">
                  Message Sent Successfully!
                </h3>
                <p className="mt-2 text-sm text-teal-700 max-w-md mx-auto">
                  Thank you for reaching out. A dedicated travel consultant will review your request and contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-teal-800 underline underline-offset-4 hover:text-teal-950"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field
                    id="firstName"
                    label="First Name"
                    placeholder="e.g. Shan"
                    value={values.firstName}
                    onChange={handleChange}
                    error={errors.firstName}
                  />
                  <Field
                    id="lastName"
                    label="Last Name"
                    placeholder="e.g. Fernando"
                    value={values.lastName}
                    onChange={handleChange}
                    error={errors.lastName}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field
                    id="email"
                    label="Email Address"
                    type="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange}
                    error={errors.email}
                  />
                  <Field
                    id="phone"
                    label="Phone / WhatsApp (Optional)"
                    type="tel"
                    placeholder="+94 77 000 0000"
                    value={values.phone}
                    onChange={handleChange}
                    error={errors.phone}
                  />
                </div>

                <Field
                  id="subject"
                  label="Subject"
                  placeholder="e.g. Custom 10-day private family tour"
                  value={values.subject}
                  onChange={handleChange}
                  error={errors.subject}
                />

                <Field
                  id="message"
                  label="Travel Plans & Questions"
                  placeholder="Tell us your tentative dates, preferred destinations, group size, and interests..."
                  value={values.message}
                  onChange={handleChange}
                  error={errors.message}
                  textarea
                />

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(0, 122, 120, 0.3)" }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#007A78] to-teal-700 px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-md hover:from-teal-800 hover:to-teal-900 transition-all duration-200"
                >
                  <Send size={16} />
                  <span>Send Inquiry</span>
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* ── Right — Info cards + map ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {/* Contact info cards */}
            <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100 sm:p-8 space-y-6">
              <h3
                className="text-xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Our Contact Details
              </h3>
              <div className="space-y-5">
                {CONTACT_INFO.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.id}
                      whileHover={{ x: 4 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          {item.title}
                        </p>
                        {item.lines.map((line) => (
                          <p key={line} className="text-xs sm:text-sm text-gray-500 font-medium">
                            {line}
                          </p>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Google Maps embed */}
            <div className="overflow-hidden rounded-xl shadow-sm border border-gray-100 bg-white p-2">
              <iframe
                title="Ceylon Travel Office — Colombo, Sri Lanka"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63371.79846348267!2d79.82118864648437!3d6.921837200000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2s!4v1718000000000!5m2!1sen!2s"
                width="100%"
                height="260"
                className="rounded-xl"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
