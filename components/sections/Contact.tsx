"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import Pill from "@/components/ui/Pill";
import Button from "@/components/ui/Button";
import styles from "./Contact.module.css";

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  message: "",
};

const CONTACT_ITEMS = [
  { icon: "📧", label: "Email Us",         value: "hello@techveda.dev" },
  { icon: "📞", label: "Call / WhatsApp",  value: "+91 89551 58941" },
  { icon: "📍", label: "Our Office",       value: "Science City Road, Ahmedabad, Gujarat 380060, India" },
  { icon: "⏰", label: "Response Time",    value: "Within 2 business hours, guaranteed" },
];

const SERVICE_OPTIONS = [
  "Web Development",
  "Mobile App",
  "AI / ML Solution",
  "SaaS Development",
  "UI/UX Design",
  "DevOps / Cloud",
  "Full Product Build",
];

const BUDGET_OPTIONS = [
  "$5K – $15K",
  "$15K – $50K",
  "$50K – $100K",
  "$100K+",
  "Equity / Partnership",
];

export default function Contact() {
  const [form, setForm]       = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]   = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate async submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1600);
  };

  return (
    <section className={`section section--white`} id="contact">
      <div className="container">
        <div className={styles.grid}>

          {/* Left — contact info */}
          <div className={styles.info}>
            <div className={styles.pillWrap}>
              <Pill>Let&apos;s Talk</Pill>
            </div>
            <h2 className={styles.title}>
              Ready to Build
              <br />
              <span className="grad-text">Something Great?</span>
            </h2>
            <p className={styles.desc}>
              Book a free 1-hour strategy session. No pressure, no sales pitch
              — just honest advice on what your product needs to succeed.
            </p>

            <div className={styles.items}>
              {CONTACT_ITEMS.map((item) => (
                <div key={item.label} className={styles.item}>
                  <div className={styles.itemIcon} aria-hidden="true">
                    {item.icon}
                  </div>
                  <div className={styles.itemText}>
                    <strong>{item.label}</strong>
                    <span>{item.value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.hours}>
              <strong>🕐 Office Hours</strong>
              <p>
                Mon–Fri: 9 AM – 7 PM IST
                <br />
                Sat: 10 AM – 2 PM IST
                <br />
                Emergency support: 24/7 for active projects
              </p>
            </div>
          </div>

          {/* Right — form */}
          <div className={styles.formCard}>
            {submitted ? (
              <div className={styles.success}>
                <span className={styles.successIcon} aria-hidden="true">✅</span>
                <h3>Message Sent!</h3>
                <p>
                  Thank you! We&apos;ll review your project details and reach out
                  within 2 business hours. Check your inbox for a confirmation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className={styles.formTitle}>Start Your Project</h3>
                <p className={styles.formSubtitle}>
                  Fill in the form and we&apos;ll get back to you within 2 hours.
                </p>

                <div className={styles.row}>
                  <div className={styles.group}>
                    <label htmlFor="name" className={styles.label}>
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      className={styles.input}
                      placeholder="John Smith"
                      required
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles.group}>
                    <label htmlFor="email" className={styles.label}>
                      Work Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={styles.input}
                      placeholder="john@company.com"
                      required
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={styles.group}>
                  <label htmlFor="company" className={styles.label}>
                    Company / Startup Name
                  </label>
                  <input
                    id="company"
                    name="company"
                    className={styles.input}
                    placeholder="Acme Inc."
                    value={form.company}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.row}>
                  <div className={styles.group}>
                    <label htmlFor="service" className={styles.label}>
                      Service Needed *
                    </label>
                    <select
                      id="service"
                      name="service"
                      className={styles.select}
                      required
                      value={form.service}
                      onChange={handleChange}
                    >
                      <option value="" disabled>
                        Select service
                      </option>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.group}>
                    <label htmlFor="budget" className={styles.label}>
                      Estimated Budget
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      className={styles.select}
                      value={form.budget}
                      onChange={handleChange}
                    >
                      <option value="" disabled>
                        Select range
                      </option>
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.group}>
                  <label htmlFor="message" className={styles.label}>
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className={styles.textarea}
                    placeholder="Describe your idea, challenges, timeline, and what success looks like…"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  type="submit"
                  fullWidth
                  disabled={loading}
                >
                  {loading ? "⏳ Sending…" : "🚀 Send Project Details — It's Free"}
                </Button>

                <p className={styles.privacy}>
                  🔒 Your information is 100% confidential. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
