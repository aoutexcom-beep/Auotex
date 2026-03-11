export default function WhyChooseSection() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary/80">
            Why Traders Choose Aoutex
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Designed for{" "}
            <span className="bg-gradient-to-r from-primary via-emerald-300 to-white bg-clip-text text-transparent">
              real trading
            </span>
          </h2>
          <p className="mt-3 text-sm text-white/65 sm:text-base">
            From the first demo order to high‑volume sessions, the platform
            stays fast, clear, and in sync with the market.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="group rounded border border-white/10 bg-gradient-to-b from-white/5 via-dark-card/80 to-dark-card p-6 shadow-lg shadow-black/40 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_45px_rgba(0,0,0,0.75)]">
            <p className="text-sm font-semibold text-white">Clean trading UI</p>
            <p className="mt-2 text-sm text-white/70">
              Minimal layout, clear order tickets, and fast chart controls keep
              you focused on decisions—not on the interface.
            </p>
          </div>
          <div className="group rounded border border-primary/30 bg-gradient-to-br from-primary/25 via-dark-card to-emerald-500/20 p-6 shadow-[0_0_40px_rgba(34,197,94,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(34,197,94,0.6)]">
            <p className="text-sm font-semibold text-white">
              Demo + real in one place
            </p>
            <p className="mt-2 text-sm text-white/80">
              Switch between demo balance and live account in a single tap to
              test setups before committing.
            </p>
          </div>
          <div className="group rounded border border-white/10 bg-gradient-to-b from-white/5 via-dark-card/80 to-dark-card p-6 shadow-lg shadow-black/40 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_45px_rgba(0,0,0,0.75)]">
            <p className="text-sm font-semibold text-white">
              Built for speed worldwide
            </p>
            <p className="mt-2 text-sm text-white/70">
              Aoutex infrastructure is tuned to deliver quick order execution
              and responsive charts in major regions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

