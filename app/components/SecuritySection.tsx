export default function SecuritySection() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built with Security{" "}
              <span className="bg-gradient-to-r from-primary to-emerald-300 bg-clip-text text-transparent">
                from Day One
              </span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/70">
              Your funds and data are protected by bank-grade encryption,
              segregated accounts, and strict risk controls. Aoutex is designed
              so you can focus on trading—not on worrying about safety.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded border border-emerald-500/20 bg-dark-card/70 p-5 shadow-lg shadow-emerald-500/5">
                <p className="text-sm font-semibold text-emerald-300">
                  Advanced Encryption
                </p>
                <p className="mt-2 text-sm text-white/70">
                  All traffic is protected with TLS 1.3 and modern ciphers.
                </p>
              </div>
              <div className="rounded border border-primary/20 bg-dark-card/70 p-5 shadow-lg shadow-primary/5">
                <p className="text-sm font-semibold text-primary">
                  Risk Controls
                </p>
                <p className="mt-2 text-sm text-white/70">
                  P&L limits, balance protection, and instant session lock.
                </p>
              </div>
              <div className="rounded border border-white/10 bg-dark-card/70 p-5">
                <p className="text-sm font-semibold text-white">
                  24/7 Monitoring
                </p>
                <p className="mt-2 text-sm text-white/70">
                  Automated systems continuously watch for suspicious activity.
                </p>
              </div>
              <div className="rounded border border-white/10 bg-dark-card/70 p-5">
                <p className="text-sm font-semibold text-white">
                  Account Controls
                </p>
                <p className="mt-2 text-sm text-white/70">
                  Secure device management and multi-step confirmations.
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute -inset-8 -z-10 bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.12),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(22,163,74,0.16),_transparent_55%)]" />
            <div className="rounded border border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 via-dark-card to-primary/5 p-[1px] shadow-[0_0_40px_rgba(16,185,129,0.25)]">
              <div className="flex flex-col gap-4 rounded bg-[#0F1E28] p-6">
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>Real-time risk engine</span>
                  <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-300">
                    ACTIVE
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-white/60">System Status</p>
                    <p className="mt-1 font-semibold text-emerald-300">
                      99.98% uptime
                    </p>
                  </div>
                  <div>
                    <p className="text-white/60">Withdrawal checks</p>
                    <p className="mt-1 font-semibold text-emerald-300">
                      3-stage review
                    </p>
                  </div>
                  <div>
                    <p className="text-white/60">Session protection</p>
                    <p className="mt-1 font-semibold text-emerald-300">
                      Device locks
                    </p>
                  </div>
                  <div>
                    <p className="text-white/60">Data region</p>
                    <p className="mt-1 font-semibold text-emerald-300">
                      Tier-1 centers
                    </p>
                  </div>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[82%] bg-gradient-to-r from-emerald-400 via-emerald-300 to-primary" />
                </div>
                <p className="text-[11px] text-white/50">
                  Security metrics are updated in real time to help protect
                  every session and transaction on Aoutex.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

