export default function StatsStrip() {
  return (
    <section className="border-y border-white/5 bg-gradient-to-r from-white/5 via-transparent to-white/5 py-6">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-6 text-center text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between sm:text-base lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="text-xs uppercase tracking-[0.2em] text-primary/80">
            Trusted Traders
          </span>
          <span className="text-lg font-semibold text-white sm:text-xl">
            120K+ active users
          </span>
        </div>
        <div className="hidden h-10 w-px bg-white/10 sm:block" />
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="text-xs uppercase tracking-[0.2em] text-primary/80">
            Executed Volume
          </span>
          <span className="text-lg font-semibold text-white sm:text-xl">
            $2.4B+ monthly trades
          </span>
        </div>
        <div className="hidden h-10 w-px bg-white/10 sm:block" />
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="text-xs uppercase tracking-[0.2em] text-primary/80">
            Average Payout
          </span>
          <span className="text-lg font-semibold text-white sm:text-xl">
            Up to 98% returns
          </span>
        </div>
      </div>
    </section>
  );
}

