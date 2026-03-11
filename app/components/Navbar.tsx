"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, type Locale } from "../context/LocaleContext";

const navLinks = [
  { href: "/", labelKey: "home" as const },
  { href: "/trade", labelKey: "trade" as const },
  { href: "/about", labelKey: "aboutUs" as const },
  { href: "/faq", labelKey: "faq" as const },
  { href: "/bonus", labelKey: "bonus" as const },
];

const locales: { value: Locale; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "es", label: "ES" },
  { value: "hi", label: "हिन्दी" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { locale, setLocale, t } = useLocale();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#0F1E28]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="https://i.postimg.cc/P5SgYLks/Whats-App-Image-2026-03-08-at-6-18-33-AM.jpg"
            alt="Aoutex Logo"
            width={40}
            height={40}
            className="rounded object-cover"
          />
          <span className="text-xl font-semibold tracking-tight text-white">
            Aoutex
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {t.nav[link.labelKey]}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 rounded border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              aria-label="Select language"
            >
              {t.lang}
              <svg
                className={`h-4 w-4 transition-transform ${langOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {langOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  aria-hidden
                  onClick={() => setLangOpen(false)}
                />
                <ul
                  className="absolute right-0 top-full z-20 mt-1 min-w-[120px] rounded border border-white/10 bg-[#1B2A36] py-1 shadow-xl"
                  role="listbox"
                >
                  {locales.map((opt) => (
                    <li key={opt.value} role="option" aria-selected={locale === opt.value}>
                      <button
                        type="button"
                        onClick={() => {
                          setLocale(opt.value);
                          setLangOpen(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-sm transition-colors hover:bg-white/10 ${
                          locale === opt.value ? "bg-primary/20 text-primary" : "text-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <Link
            href="/signup"
            className="rounded border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            {t.auth.signUp}
          </Link>
          <Link
            href="/login"
            className="rounded bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg transition-all hover:bg-primary/90 hover:shadow-glow"
          >
            {t.auth.login}
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="flex flex-col gap-1.5 rounded p-2 text-white md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span
            className={`block h-0.5 w-6 rounded-full bg-white transition-transform ${mobileOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 rounded-full bg-white transition-opacity ${mobileOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 rounded-full bg-white transition-transform ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/5 bg-[#1B2A36]/95 backdrop-blur-xl md:hidden">
          <div className="mx-auto max-w-[1280px] flex flex-col gap-1 px-4 py-4 lg:px-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded px-4 py-3 text-sm font-medium text-white/90 hover:bg-white/10"
                onClick={() => setMobileOpen(false)}
              >
                {t.nav[link.labelKey]}
              </Link>
            ))}
            <div className="my-2 border-t border-white/10 pt-2">
              <p className="px-4 py-1 text-xs font-medium text-white/50">Language</p>
              {locales.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setLocale(opt.value);
                  }}
                  className={`w-full rounded px-4 py-2 text-left text-sm ${locale === opt.value ? "text-primary" : "text-white/80"}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <Link
              href="/login"
              className="rounded px-4 py-3 text-sm font-medium text-white/90 hover:bg-white/10"
              onClick={() => setMobileOpen(false)}
            >
              {t.auth.login}
            </Link>
            <Link
              href="/signup"
              className="mt-2 rounded bg-primary px-4 py-3 text-center text-sm font-semibold text-white"
              onClick={() => setMobileOpen(false)}
            >
              {t.auth.signUp}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
