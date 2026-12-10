/** @format */

"use client";

import { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const contactItems = [
  {
    title: "Email",
    value: "hello@naisell.com",
    icon: <FaEnvelope className="text-primary" />,
  },
  {
    title: "Phone",
    value: "+880 1700 000 000",
    icon: <FaPhoneAlt className="text-primary" />,
  },
  {
    title: "Office",
    value: "Dhaka, Bangladesh",
    icon: <FaMapMarkerAlt className="text-primary" />,
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background px-4 py-16 text-on-surface sm:px-8 lg:px-16">
      <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-8  ">
          <p className="font-sans text-sm font-medium text-primary">
            Contact us
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            We are here to help.
          </h1>
          <p className="mt-5 text-lg leading-8 text-on-surface-variant">
            Reach out for product questions, account support, or anything
            related to the NaiSell experience.
          </p>

          <div className="mt-8 space-y-4">
            {contactItems.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-2xl border border-outline-variant bg-surface-container-low p-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-container-high">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-on-surface">
                    {item.title}
                  </p>
                  <p className="text-sm text-on-surface-variant">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-8  ">
          <h2 className="text-2xl font-semibold text-on-surface">
            Send us a message
          </h2>
          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your name"
              className="w-full rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 font-sans text-sm text-on-surface outline-none transition-colors placeholder:text-outline focus:border-primary"
              required
            />
            <input
              type="email"
              placeholder="Your email"
              className="w-full rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 font-sans text-sm text-on-surface outline-none transition-colors placeholder:text-outline focus:border-primary"
              required
            />
            <textarea
              rows="5"
              placeholder="How can we help?"
              className="w-full rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 font-sans text-sm text-on-surface outline-none transition-colors placeholder:text-outline focus:border-primary"
              required
            />
            <button
              type="submit"
              className="rounded-lg bg-primary px-5 py-2.5 font-sans text-sm font-semibold text-on-primary transition-colors hover:bg-primary/90"
            >
              {submitted ? "Message sent" : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
