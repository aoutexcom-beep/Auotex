"use client";

import { useState } from "react";

const faqItems = [
  {
    question: "What is this platform?",
    answer:
      "Aoutex is a modern online trading platform where you can trade forex, crypto, commodities, and other instruments. We offer real-time charts, fast execution, and a simple interface for both new and experienced traders.",
  },
  {
    question: "How does trading work?",
    answer:
      "You choose an asset, set your trade amount and expiration time, then predict whether the price will go up or down. If your prediction is correct at expiration, you receive a payout. You can start with a demo account to practice risk-free.",
  },
  {
    question: "How do I create an account?",
    answer:
      "Click Sign Up, enter your email and a secure password, and confirm your details. Once registered, you can verify your identity, fund your account, and start trading. Demo accounts are available with virtual balance for practice.",
  },
  {
    question: "Is the platform secure?",
    answer:
      "Yes. We use bank-grade encryption, secure authentication, and industry best practices to protect your data and funds. Withdrawals are processed according to our security and verification procedures.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="min-h-[80vh] py-20 md:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-white/60">
            Find answers to common questions about trading and the platform.
          </p>

          <div className="mt-10 space-y-3">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="overflow-hidden rounded border border-white/10 bg-[#1B2A36] shadow-xl transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-white/5"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-semibold text-white">{item.question}</span>
                  <svg
                    className={`h-5 w-5 shrink-0 text-white/60 transition-transform duration-200 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <div
                  className={`grid transition-all duration-200 ease-out ${
                    openIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-white/10 px-6 py-4 text-white/70">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
