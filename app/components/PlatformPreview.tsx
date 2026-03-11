import TradingChart from "./TradingChart";

export default function PlatformPreview() {
  return (
    <section id="platform" className="py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-6">
        <div className="mb-8 text-center sm:mb-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            Professional Trading Interface
          </h2>
          <p className="mt-2 text-white/60 sm:mt-3 sm:text-base">
            One platform. All markets. Zero compromise.
          </p>
        </div>

        <div className="overflow-hidden rounded border border-white/10 bg-dark-card/80 shadow-xl shadow-glow-soft backdrop-blur-sm">
          <div className="border-b border-white/10 p-3 sm:p-4 md:p-6">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <select className="rounded border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white outline-none focus:ring-2 focus:ring-primary/50 sm:px-4 sm:py-2.5">
                <option>BTC / USD</option>
                <option>ETH / USD</option>
                <option>EUR / USD</option>
                <option>GBP / USD</option>
              </select>
              <select className="rounded border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 outline-none">
                <option>1 minute</option>
                <option>5 minutes</option>
                <option>15 minutes</option>
                <option>1 hour</option>
                <option>4 hours</option>
              </select>
              <div className="ml-auto flex items-center gap-2 text-sm text-white/60">
                <span className="hidden sm:inline">Amount</span>
                <input
                  type="text"
                  placeholder="100"
                  className="w-20 rounded border border-white/10 bg-white/5 px-3 py-2 text-white outline-none placeholder:text-white/40 sm:w-24"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-0 lg:grid-cols-3">
            <div className="p-3 sm:p-4 md:p-6 lg:col-span-2">
              <div className="rounded bg-dark ring-1 ring-white/5 shadow-glow-soft">
                <TradingChart height={320} className="rounded" />
              </div>
            </div>

            <div className="border-t border-white/10 p-4 sm:p-6 lg:border-t-0 lg:border-l lg:border-white/10">
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-white/60">
                    Trade amount
                  </label>
                  <input
                    type="text"
                    defaultValue="100"
                    className="w-full rounded border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none focus:ring-2 focus:ring-primary/50 sm:py-3"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-white/60">
                    Expiration
                  </label>
                  <select className="w-full rounded border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none sm:py-3">
                    <option>1 min</option>
                    <option>5 min</option>
                    <option>15 min</option>
                    <option>1 hour</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 sm:gap-3">
                  <button
                    type="button"
                    className="rounded bg-primary py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-primary/90 hover:shadow-glow sm:py-3.5"
                  >
                    BUY
                  </button>
                  <button
                    type="button"
                    className="rounded bg-danger py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-danger/90 hover:shadow-glow-red sm:py-3.5"
                  >
                    SELL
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
