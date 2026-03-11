import TradingChart from "../components/TradingChart";

export const metadata = {
  title: "Trade | Aoutex",
  description: "Trade global markets with advanced charts and tools.",
};

export default function TradePage() {
  return (
    <main className="min-h-[80vh] py-6 md:py-8">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:gap-8">
          {/* Chart area */}
          <div className="order-2 lg:order-1">
            <div className="rounded border border-white/10 bg-[#1B2A36] p-4 shadow-xl md:p-6">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <select className="rounded border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white outline-none focus:ring-2 focus:ring-primary/50">
                  <option>BTC / USD</option>
                  <option>ETH / USD</option>
                  <option>EUR / USD</option>
                  <option>GBP / USD</option>
                </select>
                <select className="rounded border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 outline-none">
                  <option>1m</option>
                  <option>5m</option>
                  <option>15m</option>
                  <option>1h</option>
                  <option>4h</option>
                </select>
              </div>
              <div className="rounded bg-[#0F1E28] ring-1 ring-white/5">
                <TradingChart height={480} className="rounded" />
              </div>
            </div>
          </div>

          {/* Trading panel */}
          <div className="order-1 lg:order-2">
            <div className="sticky top-24 rounded border border-white/10 bg-[#1B2A36] p-6 shadow-xl">
              <h2 className="text-lg font-semibold text-white">Place Trade</h2>
              <div className="mt-6 space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-white/70">
                    Asset
                  </label>
                  <select className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary/50">
                    <option>BTC / USD</option>
                    <option>ETH / USD</option>
                    <option>EUR / USD</option>
                    <option>GBP / USD</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-white/70">
                    Trade amount
                  </label>
                  <input
                    type="text"
                    defaultValue="100"
                    placeholder="0.00"
                    className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/40 focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-white/70">
                    Time / Expiration
                  </label>
                  <select className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-primary/50">
                    <option>1 minute</option>
                    <option>5 minutes</option>
                    <option>15 minutes</option>
                    <option>1 hour</option>
                    <option>4 hours</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    className="rounded bg-primary py-3.5 font-semibold text-white shadow-lg transition-all hover:bg-primary/90 hover:shadow-glow"
                  >
                    BUY
                  </button>
                  <button
                    type="button"
                    className="rounded bg-danger py-3.5 font-semibold text-white shadow-lg transition-all hover:bg-danger/90 hover:shadow-glow-red"
                  >
                    SELL
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
