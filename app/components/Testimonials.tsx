"use client";

const testimonials = [
  {
    quote:
      "Great platform, everything works smoothly. Support is excellent and the trading platform runs at great speed with online quotes and expiration from 1 minute to 4 hours.",
    name: "Alex M.",
    id: "77455662",
  },
  {
    quote:
      "Excellent app for trading. Withdrawals are always on time. Customer support solves all queries quickly. All indicators are easy to use. Mind-blowing app for trading.",
    name: "Hitesh L.",
    id: "665432331",
  },
  {
    quote:
      "Charts are quick to respond to market fluctuations and highly customizable. The platform has dozens of indicators you can fine-tune. Deposits and withdrawals are fast.",
    name: "Ashok K.",
    id: "123332164",
  },
  {
    quote:
      "The demo account helped me understand the platform with zero risk. Once I switched to real trades, the experience stayed just as smooth.",
    name: "Priya S.",
    id: "99823321",
  },
  {
    quote:
      "Mobile trading is excellent. I can open and close positions from anywhere and the chart stays responsive, even on a slow connection.",
    name: "Rahul D.",
    id: "77654220",
  },
];

function TestimonialCard({
  quote,
  name,
  id,
}: {
  quote: string;
  name: string;
  id: string;
}) {
  return (
    <div className="group relative w-[320px] shrink-0 overflow-hidden rounded border border-white/10 bg-gradient-to-br from-white/5 via-dark-card/80 to-primary/10 p-6 shadow-lg shadow-black/40 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_0_32px_rgba(34,197,94,0.55)] sm:w-[360px] md:w-[380px] md:p-8">
      <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-primary/15 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />
      <div className="flex items-center gap-2 text-xs text-amber-300/90">
        <span className="text-[11px] uppercase tracking-[0.25em] text-primary/80">
          Verified Trader
        </span>
      </div>
      <p className="relative mt-4 text-sm leading-relaxed text-white/85 md:text-base">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
        <div>
          <p className="font-semibold text-white">{name}</p>
          <p className="mt-0.5 text-[11px] text-white/50">Client ID: {id}</p>
        </div>
        <div className="flex items-center gap-1 text-xs text-amber-300">
          <span>★★★★★</span>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Loved by traders worldwide
          </h2>
          <p className="mt-3 text-white/60">
            Real feedback from traders who use Aoutex every day.
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0F1E28] via-[#0F1E28]/80 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0F1E28] via-[#0F1E28]/80 to-transparent" />
          <div className="flex animate-testimonial-scroll gap-6">
            {[...testimonials, ...testimonials].map((t, i) => (
              <TestimonialCard
                key={`${t.id}-${i}`}
                quote={t.quote}
                name={t.name}
                id={t.id}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
