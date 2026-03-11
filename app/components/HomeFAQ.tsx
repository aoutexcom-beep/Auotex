"use client";

import { useState } from "react";

const faqItems = [
  {
    question: "What is this platform?",
    answer:
      "Aoutex is a modern online trading platform where you can trade forex, crypto, commodities, and other instruments with real-time charts and fast execution.",
  },
  {
    question: "How do I start trading?",
    answer:
      "Create a free account, activate your demo balance, and place practice trades. When you are ready, fund your real account and switch in a single tap.",
  },
  {
    question: "Is there a demo account?",
    answer:
      "Yes. You can use a demo balance to test strategies and learn how the interface works before risking real funds.",
  },
  {
    question: "Are my funds secure?",
    answer:
      "We use encryption, secure authentication, and layered risk controls to help protect your data and balances.",
  },
];

export default function HomeFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-sm text-white/65 sm:text-base">
            Quick answers about getting started, demo balances, and security.
          </p>
        </div>
        <div className="mx-auto max-w-2xl space-y-3">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="overflow-hidden rounded border border-white/10 bg-dark-card/80 shadow-lg shadow-black/35 transition-all"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-white transition-colors hover:bg-white/5 sm:px-6"
                aria-expanded={openIndex === index}
              >
                <span>{item.question}</span>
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
                  <div className="border-t border-white/10 px-5 py-4 text-sm text-white/70 sm:px-6">
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

