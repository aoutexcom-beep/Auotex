import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="relative overflow-hidden rounded border border-white/10 bg-gradient-to-br from-dark-card to-dark-card/80 px-6 py-12 text-center shadow-xl shadow-glow-soft md:px-16 md:py-20">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-50" />
          <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-primary/25 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />

          <div className="relative">
            <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl">
              Start Trading Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-white/70 sm:mt-4 sm:text-lg">
              Join thousands of traders. Open your account in minutes and
              access global markets.
            </p>
            <Link
              href="/signup"
              className="mt-6 inline-flex rounded bg-gradient-to-r from-primary to-emerald-500 px-6 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-glow hover:shadow-glow-lg sm:mt-8 sm:px-8 sm:py-4 sm:text-lg"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
