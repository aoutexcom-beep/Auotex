import Link from "next/link";
import TradingChart from "./TradingChart";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden py-16 sm:py-20 md:py-24 lg:py-32"
    >
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="space-y-6 sm:space-y-8">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Trade Global Markets{" "}
              <span className="bg-gradient-to-r from-primary to-emerald-400 bg-clip-text text-transparent">
                With Confidence
              </span>
            </h1>
            <p className="max-w-lg text-base text-white/70 sm:text-lg">
              Register Quotex account and get $ 10,000 on a demo account for
              learning to trade.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:scale-[1.02] hover:bg-primary/90 hover:shadow-glow sm:px-6 sm:py-3.5 sm:text-base"
              >
                Start Trading
              </Link>
              <Link
                href="#platform"
                className="inline-flex items-center gap-2 rounded border border-white/20 bg-glass px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/30 hover:bg-white/10 hover:shadow-glow-soft sm:px-6 sm:py-3.5 sm:text-base"
              >
                Explore Platform
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded border border-white/10 bg-dark-card/80 p-4 shadow-xl shadow-black/20 shadow-glow-soft backdrop-blur-sm transition-all hover:border-primary/20 hover:shadow-glow hover:shadow-primary/10 md:p-6">
              <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-primary/25 blur-3xl" />
              <div className="absolute -bottom-16 -left-16 h-32 w-32 rounded-full bg-primary/15 blur-3xl" />

              <div className="relative space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <select className="rounded border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white outline-none focus:ring-2 focus:ring-primary/50">
                    <option>BTC / USD</option>
                    <option>ETH / USD</option>
                    <option>EUR / USD</option>
                  </select>
                  <select className="rounded border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 outline-none">
                    <option>1m</option>
                    <option>5m</option>
                    <option>15m</option>
                    <option>1h</option>
                  </select>
                </div>

                <div className="rounded bg-dark ring-1 ring-white/5 shadow-glow-soft">
                  <TradingChart height={220} className="rounded" />
                </div>

                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <button
                    type="button"
                    className="rounded bg-primary py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-primary/90 hover:shadow-glow sm:py-3"
                  >
                    Buy
                  </button>
                  <button
                    type="button"
                    className="rounded bg-danger/90 py-2.5 text-sm font-semibold text-white transition-all hover:bg-danger hover:shadow-glow-red sm:py-3"
                  >
                    Sell
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
