export default function PaymentsSection() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary/80">
            Deposits & Withdrawals
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Fast, reliable{" "}
            <span className="bg-gradient-to-r from-primary via-emerald-300 to-white bg-clip-text text-transparent">
              payouts
            </span>
          </h2>
          <p className="mt-3 text-sm text-white/65 sm:text-base">
            Fund your account and withdraw profits with confidence using secure,
            modern payment rails.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="group rounded border border-white/10 bg-gradient-to-b from-white/5 via-dark-card/80 to-dark-card p-6 shadow-lg shadow-black/40 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_45px_rgba(0,0,0,0.75)]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary/80">
              Deposits
            </p>
            <p className="mt-3 text-lg font-semibold text-white">
              Instant funding options
            </p>
            <p className="mt-2 text-sm text-white/70">
              Top up your balance in minutes with secure card and wallet
              methods.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-white/60">
              <li>• Low minimum deposit</li>
              <li>• Real-time balance updates</li>
              <li>• Encrypted payment processing</li>
            </ul>
          </div>

          <div className="group rounded border border-primary/30 bg-gradient-to-br from-primary/25 via-dark-card to-emerald-500/20 p-6 shadow-[0_0_40px_rgba(34,197,94,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(34,197,94,0.6)]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200/90">
              Withdrawals
            </p>
            <p className="mt-3 text-lg font-semibold text-white">
              Transparent cash‑out process
            </p>
            <p className="mt-2 text-sm text-white/80">
              Request payouts directly from your dashboard with clear status
              tracking.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-white/70">
              <li>• Quick processing windows</li>
              <li>• No hidden payout steps</li>
              <li>• Email and in‑app confirmations</li>
            </ul>
          </div>

          <div className="group rounded border border-white/10 bg-gradient-to-b from-white/5 via-dark-card/80 to-dark-card p-6 shadow-lg shadow-black/40 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_45px_rgba(0,0,0,0.75)]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary/80">
              Account control
            </p>
            <p className="mt-3 text-lg font-semibold text-white">
              Full visibility on every move
            </p>
            <p className="mt-2 text-sm text-white/70">
              Export statements, track each transaction, and manage your
              balances with clarity.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-white/60">
              <li>• Detailed transaction history</li>
              <li>• Balance snapshots by date</li>
              <li>• Secure two‑step confirmations</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

