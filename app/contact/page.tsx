"use client";

import { FormEvent, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,

  Send,
} from "lucide-react";
import Navbar from "../componets/Navbar";
import Footer from "../componets/Footer";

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
    title: "Quick Contact",
    lines: ["info@ceylontravel.com", "support@ceylontravel.com"],
  },
  {
    id: "phone",
    icon: Phone,
    title: "Phone Number",
    lines: ["+94 11 234 5678", "+94 77 987 6543"],
  },
  {
    id: "address",
    icon: MapPin,
    title: "Headquarters",
    lines: ["42 Galle Road, Colombo 03", "Sri Lanka"],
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
    "w-full rounded-lg border bg-gray-50 px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 outline-none transition-all focus:bg-white focus:ring-2",
    error
      ? "border-red-300 focus:ring-red-400"
      : "border-gray-200 focus:ring-teal-500 focus:border-teal-500",
  ].join(" ");

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-gray-700">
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
        <p id={errorId} role="alert" className="text-xs font-medium text-red-600">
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
    // Clear field error on change
    if (errors[name as keyof ContactFormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    // No backend yet — swap this for a POST to /api/contact when ready
    setSubmitted(true);
    setValues(INITIAL_VALUES);
  }

  return (
    <main className="min-h-screen bg-gray-50 font-sans">
        <Navbar />
      {/* ── Hero Banner ───────────────────────────────────────────────────── */}
      <section className="relative h-[280px] w-full overflow-hidden sm:h-[340px] md:h-[400px]">
        <img
          src="/images/contact.jpg"
          alt="Contact Ceylon Travel"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 text-center sm:px-6">
          <span className="mb-3 inline-block rounded-full border border-teal-300 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-teal-300">
            Write To Us
          </span>
          <h1
            className="text-3xl font-extrabold text-white sm:text-4xl md:text-5xl"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Get In Touch
          </h1>
          <p className="mt-3 max-w-xl text-sm text-gray-200 sm:text-base">
            Have a question about a tour, or ready to start planning your Sri
            Lankan adventure? We&apos;re here to help.
          </p>
        </div>
      </section>

      {/* ── Main content ──────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_480px]">

          {/* ── Left — Contact form ─────────────────────────────────────── */}
          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-10">
            <h2
              className="text-3xl font-extrabold text-gray-900"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Let&apos;s Talk!
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Fill out the form below and our travel experts will get back to
              you within 24 hours.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-xl bg-teal-50 p-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-teal-100">
                  <Send size={22} className="text-teal-700" />
                </div>
                <h3 className="text-base font-bold text-teal-800">
                  Message Sent!
                </h3>
                <p className="mt-1 text-sm text-teal-600">
                  Thank you for reaching out. We&apos;ll be in touch shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sm font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-900"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field
                    id="firstName"
                    label="First Name"
                    placeholder="e.g. Ashan"
                    value={values.firstName}
                    onChange={handleChange}
                    error={errors.firstName}
                  />
                  <Field
                    id="lastName"
                    label="Last Name"
                    placeholder="e.g. Perera"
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
                    label="Phone (optional)"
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
                  placeholder="e.g. Custom tour inquiry"
                  value={values.subject}
                  onChange={handleChange}
                  error={errors.subject}
                />

                <Field
                  id="message"
                  label="Message"
                  placeholder="Tell us about your travel plans, dates, group size, or any questions..."
                  value={values.message}
                  onChange={handleChange}
                  error={errors.message}
                  textarea
                />

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-8 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* ── Right — Info cards + map ─────────────────────────────────── */}
          <div className="flex flex-col gap-6">

            {/* Contact info cards */}
            <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <div className="space-y-6">
                {CONTACT_INFO.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.id} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-teal-50">
                        <Icon size={18} className="text-teal-700" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          {item.title}
                        </p>
                        {item.lines.map((line) => (
                          <p key={line} className="text-sm text-gray-500">
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Follow us */}
              <div className="mt-8 border-t border-gray-100 pt-6">
                <p
                  className="mb-3 text-lg font-extrabold text-gray-900"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Follow Us
                </p>
                <div className="flex gap-3">
                  
                </div>
              </div>
            </div>

            {/* Google Maps embed — Colombo, Sri Lanka */}
            <div className="overflow-hidden rounded-2xl shadow-sm">
              <iframe
                title="Ceylon Travel Office — Colombo, Sri Lanka"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63371.79846348267!2d79.82118864648437!3d6.921837200000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2s!4v1718000000000!5m2!1sen!2s"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}