"use client";

import React, { useRef, useState } from "react";
import { api } from "@/lib/api-client";
import { useStore } from "@/context/store-context";

const INQUIRY_TOPICS = [
  "Order Status & Delivery",
  "Product & Ingredient Question",
  "Returns & Damaged Package",
  "Bulk, Clinic & Retail Partnerships",
  "General Inquiry",
] as const;

const COMMON_QUESTIONS = [
  {
    question: "How fast will my order arrive?",
    answer:
      "Orders are dispatched within 24–48 hours and typically arrive within 2–4 business days across major cities and 4–6 days elsewhere.",
  },
  {
    question: "Are your gummies 100% vegetarian?",
    answer:
      "Yes. All our daily multivitamin, shilajit, and eye care gummies are crafted with plant-based fruit pectin—zero animal gelatin.",
  },
  {
    question: "What if a jar or canister arrives damaged?",
    answer:
      "Share a photo with your Order ID within 48 hours of delivery and our support team will arrange a prompt replacement.",
  },
];

export default function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    orderId: "",
    subject: INQUIRY_TOPICS[0] as string,
    message: "",
  });
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const requestKey = useRef("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;

    if (!consent) {
      setError("Please confirm that we may contact you regarding your inquiry.");
      return;
    }

    setBusy(true);
    setError("");

    const extraMeta: string[] = [];
    if (form.phone.trim()) extraMeta.push(`Phone: ${form.phone.trim()}`);
    if (form.orderId.trim()) extraMeta.push(`Order ID: ${form.orderId.trim()}`);

    const compiledMessage =
      extraMeta.length > 0
        ? `[${extraMeta.join(" | ")}]\n\n${form.message.trim()}`
        : form.message.trim();

    try {
      requestKey.current ||= crypto.randomUUID();
      const result = await api<{ id?: string }>(
        "contact-inquiries",
        "POST",
        {
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject,
          message: compiledMessage,
          consent: true,
        },
        requestKey.current,
      );

      const refNumber = result?.id
        ? `#TWH-${result.id.slice(0, 4).toUpperCase()}`
        : `#TWH-${Math.floor(1000 + Math.random() * 9000)}`;

      setSubmittedRef(refNumber);
      showToast(
        "Message sent",
        `Reference ${refNumber} — our team will reply within one business day.`,
      );
      requestKey.current = "";
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send your message right now. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setError("");
    setConsent(false);
    setForm({
      name: "",
      email: "",
      phone: "",
      orderId: "",
      subject: INQUIRY_TOPICS[0],
      message: "",
    });
  };

  const inputClass =
    "w-full rounded-md border border-[#DCD8CC] bg-[#F7F5EE]/50 px-3.5 py-2.5 text-sm text-[#1C221F] placeholder:text-[#5C6460]/70 focus:border-[#1F3A2E] focus:bg-white focus:outline-none transition";

  return (
    <div className="bg-[#F7F5EE] text-[#1C221F]">
      {/* ── Asymmetric 2-Column Editorial Layout ───────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-14 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <h1 className="font-serif text-4xl lg:text-5xl text-[#1C221F] font-normal leading-[1.08] tracking-tight">
              Get in touch with{" "}
              <span className="italic font-normal text-[#1F3A2E]">
                our team.
              </span>
            </h1>

            <p className="text-base text-[#5C6460] mt-4 leading-relaxed">
              Have a question about our daily gummies, protein blends,
              ingredients, or an existing order? Reach out directly and
              we&apos;ll respond within one business day.
            </p>

            {/* Direct Contact Details */}
            <dl className="mt-10 divide-y divide-[#DCD8CC] border-y border-[#DCD8CC]">
              <div className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <dt className="text-xs font-medium text-[#5C6460]">
                  Customer Support Email
                </dt>
                <dd className="text-sm font-medium">
                  <a
                    href="mailto:care@thewellnesshouse.in"
                    className="text-[#1F3A2E] hover:underline underline-offset-4"
                  >
                    care@thewellnesshouse.in
                  </a>
                </dd>
              </div>

              <div className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <dt className="text-xs font-medium text-[#5C6460]">
                  Support Helpline
                </dt>
                <dd className="text-sm font-medium">
                  <a
                    href="tel:+911148920190"
                    className="text-[#1C221F] hover:text-[#1F3A2E] hover:underline underline-offset-4"
                  >
                    +91 (011) 4892-0190
                  </a>
                </dd>
              </div>

              <div className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <dt className="text-xs font-medium text-[#5C6460]">
                  Support Hours
                </dt>
                <dd className="text-sm text-[#1C221F]">
                  Monday – Saturday, 9:30 AM – 6:30 PM IST
                </dd>
              </div>

              <div className="py-4 space-y-1">
                <dt className="text-xs font-medium text-[#5C6460]">
                  Registered Office
                </dt>
                <dd className="text-sm text-[#1C221F] leading-relaxed">
                  The Wellness House Pvt. Ltd., Mehrauli-Gurgaon Road, New Delhi
                  110030
                </dd>
              </div>
            </dl>

            {/* Sealed & Batch-Verified Dispatch Note */}
            <div className="mt-8 bg-[#EFECE4] border border-[#DCD8CC] rounded-lg p-5">
              <h2 className="font-serif text-base font-medium text-[#1C221F]">
                Sealed &amp; Batch-Verified Dispatch
              </h2>
              <p className="text-xs text-[#5C6460] mt-1.5 leading-relaxed">
                All supplements and nutrition products are stored in
                climate-controlled facilities and dispatched in tamper-evident,
                batch-tested packaging within 24–48 hours.
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#DCD8CC] rounded-lg p-7 sm:p-10">
              <h2 className="font-serif text-2xl text-[#1C221F] font-normal">
                Send us a message
              </h2>
              <p className="text-xs text-[#5C6460] mt-1 mb-7">
                Fields marked with * are required.
              </p>

              {submittedRef ? (
                <div className="bg-[#EDF2EE] border border-[#1F3A2E]/20 rounded-lg p-6 space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A2E]">
                      Inquiry Reference {submittedRef}
                    </p>
                    <h3 className="font-serif text-xl text-[#1C221F]">
                      Thank you, {form.name.trim() || "we received your note"}.
                    </h3>
                    <p className="text-sm text-[#5C6460] leading-relaxed">
                      We have logged your message under{" "}
                      <span className="font-medium text-[#1C221F]">
                        {form.subject}
                      </span>{" "}
                      and sent a copy to{" "}
                      <span className="font-medium text-[#1C221F]">
                        {form.email}
                      </span>
                      . Our customer support team responds within one business
                      day.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs font-medium text-[#1F3A2E] underline underline-offset-4 hover:opacity-80 cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  onChange={() => {
                    requestKey.current = "";
                    if (error) setError("");
                  }}
                >
                  {/* Row 1 */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#1C221F] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Aditi Sen"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#1C221F] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="aditi@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid sm:grid-cols-2 gap-5 mt-5">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-[#1C221F] mb-1.5"
                      >
                        Phone Number (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="+91 98765 43210"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-order-id"
                        className="block text-xs font-medium text-[#1C221F] mb-1.5"
                      >
                        Order ID (Optional)
                      </label>
                      <input
                        id="contact-order-id"
                        type="text"
                        value={form.orderId}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            orderId: e.target.value,
                          }))
                        }
                        placeholder="e.g. TWH-1042"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="mt-5">
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-[#1C221F] mb-1.5"
                    >
                      How can we help? *
                    </label>
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          subject: e.target.value,
                        }))
                      }
                      className={inputClass}
                    >
                      {INQUIRY_TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Row 4 */}
                  <div className="mt-5">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#1C221F] mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Tell us about your question or order details..."
                      className={inputClass}
                    />
                  </div>

                  {/* Consent Checkbox */}
                  <div className="mt-5 flex items-start gap-2.5">
                    <input
                      id="contact-consent"
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded-sm border-[#DCD8CC] accent-[#1F3A2E] cursor-pointer"
                    />
                    <label
                      htmlFor="contact-consent"
                      className="text-xs text-[#5C6460] leading-relaxed cursor-pointer"
                    >
                      I agree to be contacted via email or phone regarding my
                      inquiry.
                    </label>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="mt-4 text-xs font-medium text-[#9E5A3C]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={busy}
                    className="mt-6 w-full rounded-md bg-[#1F3A2E] text-[#F7F5EE] py-3.5 text-sm font-medium hover:bg-[#152920] transition cursor-pointer disabled:opacity-60"
                  >
                    {busy ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Common Questions Section ───────────────────────────── */}
      <section className="border-t border-[#DCD8CC] bg-[#F3F0E6] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-serif text-2xl lg:text-3xl text-[#1C221F] font-normal mb-8">
            Common Questions
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {COMMON_QUESTIONS.map((item) => (
              <div
                key={item.question}
                className="border-t border-[#DCD8CC] pt-5 space-y-2"
              >
                <h3 className="text-sm font-semibold text-[#1C221F]">
                  {item.question}
                </h3>
                <p className="text-sm text-[#5C6460] leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
