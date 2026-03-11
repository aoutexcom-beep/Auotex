export const metadata = {
  title: "Bonus & Promotions | Aoutex",
  description: "Welcome bonus, trading rewards, and special promotions.",
};

const promotions = [
  {
    title: "Welcome Bonus",
    description: "Get a bonus on your first deposit. Start trading with extra funds and explore the platform risk-free.",
    highlight: "Up to 100% on first deposit",
    icon: "🎁",
  },
  {
    title: "Trading Rewards",
    description: "Earn rewards as you trade. The more you trade, the more you can earn through our loyalty program.",
    highlight: "Ongoing cashback & rewards",
    icon: "🏆",
  },
  {
    title: "Special Promotions",
    description: "Limited-time offers and seasonal campaigns. Check back regularly for new bonuses and contests.",
    highlight: "Limited-time offers",
    icon: "⭐",
  },
];

export default function BonusPage() {
  return (
    <main className="min-h-[80vh] py-20 md:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <section className="mb-16 text-center">
          <h1 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            Bonus & Promotions
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
            Boost your trading with welcome bonuses, rewards, and special offers.
          </p>
        </section>

        <div className="grid gap-8 md:grid-cols-3">
          {promotions.map((promo) => (
            <div
              key={promo.title}
              className="group relative overflow-hidden rounded border border-primary/30 bg-[#1B2A36] p-8 shadow-xl transition-all hover:border-primary/50 hover:shadow-glow hover:shadow-primary/10"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <span className="text-3xl" role="img" aria-hidden>{promo.icon}</span>
                <h2 className="mt-4 text-xl font-bold text-white">{promo.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  {promo.description}
                </p>
                <p className="mt-4 inline-block rounded bg-primary/20 px-3 py-1.5 text-sm font-semibold text-primary">
                  {promo.highlight}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="/signup"
            className="inline-flex rounded bg-primary px-8 py-3.5 font-semibold text-white shadow-lg transition-all hover:bg-primary/90 hover:shadow-glow"
          >
            Claim Offer
          </a>
        </div>
      </div>
    </main>
  );
}
