export default function MobileAppSection() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary/80">
              Trade Anywhere
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Aoutex on{" "}
              <span className="bg-gradient-to-r from-primary via-emerald-300 to-white bg-clip-text text-transparent">
                mobile and desktop
              </span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/70">
              Open, manage, and close trades from any device. The same fast
              charts, execution, and tools—optimized for iOS, Android, and web.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="inline-flex items-center justify-center rounded border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all hover:border-primary/50 hover:bg-primary/20">
                <span className="mr-2 h-2 w-2 rounded-full bg-emerald-400" />
                Download for Android
              </button>
              <button className="inline-flex items-center justify-center rounded border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all hover:border-primary/50 hover:bg-primary/20">
                <span className="mr-2 h-2 w-2 rounded-full bg-slate-300" />
                Download for iOS
              </button>
            </div>
            <p className="mt-4 text-xs text-white/50">
              Real accounts and demo mode are fully synchronized across all
              devices.
            </p>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(22,163,74,0.16),_transparent_55%)]" />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded border border-white/10 bg-[#111c25] p-4 shadow-lg shadow-sky-500/10">
                  <p className="text-xs text-white/60">Average order execution</p>
                  <p className="mt-2 text-2xl font-semibold text-white">30 ms</p>
                  <p className="mt-1 text-[11px] text-emerald-300">
                    Low-latency engine tuned for mobiles
                  </p>
                </div>
                <div className="rounded border border-primary/25 bg-gradient-to-br from-primary/20 via-[#111c25] to-emerald-500/15 p-4 shadow-[0_0_35px_rgba(34,197,94,0.35)]">
                  <p className="text-xs text-white/60">Live markets</p>
                  <p className="mt-2 text-2xl font-semibold text-white">250+</p>
                  <p className="mt-1 text-[11px] text-white/65">
                    Forex, crypto, indices, and more
                  </p>
                </div>
                <div className="rounded border border-white/10 bg-[#111c25] p-4">
                  <p className="text-xs text-white/60">Alerts & notifications</p>
                  <p className="mt-2 text-sm text-white/75">
                    Price alerts, result summaries, and session reminders.
                  </p>
                </div>
                <div className="rounded border border-white/10 bg-[#111c25] p-4">
                  <p className="text-xs text-white/60">Interface</p>
                  <p className="mt-2 text-sm text-white/75">
                    Tuned for fast one-hand trading and quick actions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

