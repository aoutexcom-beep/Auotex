const markets = [
  {
    symbol: "BTC / USD",
    price: "67,432.50",
    change: "+2.34",
    positive: true,
    icon: "₿",
  },
  {
    symbol: "ETH / USD",
    price: "3,245.80",
    change: "-0.82",
    positive: false,
    icon: "Ξ",
  },
  {
    symbol: "EUR / USD",
    price: "1.0842",
    change: "+0.12",
    positive: true,
    icon: "€",
  },
  {
    symbol: "GBP / USD",
    price: "1.2634",
    change: "-0.05",
    positive: false,
    icon: "£",
  },
];

export default function Markets() {
  return (
    <section id="markets" className="py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-6">
        <div className="mb-8 text-center sm:mb-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            Live Markets
          </h2>
          <p className="mt-2 text-white/60 sm:mt-3">
            Trade the world&apos;s most popular assets with tight spreads.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {markets.map((market) => (
            <div
              key={market.symbol}
              className="group relative overflow-hidden rounded border border-white/10 bg-gradient-to-b from-white/5 via-dark-card/80 to-dark-card p-4 shadow-lg shadow-black/40 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_45px_rgba(0,0,0,0.75)] sm:p-6"
            >
              <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-primary/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded bg-white/10 text-xl transition-colors duration-300 group-hover:bg-primary/90 group-hover:text-white">
                    {market.icon}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{market.symbol}</p>
                    <p className="text-2xl font-bold text-white">
                      ${market.price}
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    market.positive
                      ? "bg-primary/20 text-primary"
                      : "bg-danger/20 text-danger"
                  }`}
                >
                  {market.change}%
                </span>
              </div>
              <div className="mt-4 h-12 rounded bg-white/5 p-2">
                <div className="flex h-full items-end gap-0.5">
                  {[30, 45, 40, 55, 50, 60, 45, 70, 55, 65].map((h, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded ${
                        market.positive ? "bg-primary/50" : "bg-danger/50"
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
