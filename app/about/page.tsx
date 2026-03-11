export const metadata = {
  title: "About Us | Aoutex",
  description: "Learn about Aoutex trading platform and our mission.",
};

const advantages = [
  {
    title: "Fast Execution",
    description: "Sub-millisecond order execution with low-latency infrastructure across global markets.",
  },
  {
    title: "400+ Instruments",
    description: "Trade forex, crypto, commodities, and indices from a single account.",
  },
  {
    title: "Secure & Regulated",
    description: "Bank-grade security, cold storage, and transparent operations for your peace of mind.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-[80vh] py-20 md:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <section className="mb-20">
          <h1 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            About Aoutex
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/70">
            We are building the modern trading platform for retail and professional
            traders who demand speed, clarity, and control.
          </p>
        </section>

        <section className="mb-20">
          <div className="rounded border border-white/10 bg-[#1B2A36] p-8 shadow-xl md:p-12">
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              Platform Overview
            </h2>
            <p className="mt-4 leading-relaxed text-white/70">
              Aoutex provides a full-featured trading experience with real-time
              charts, multiple asset classes, and powerful tools. Our platform runs
              on modern technology to deliver fast execution and a smooth
              experience on desktop and mobile.
            </p>
          </div>
        </section>

        <section className="mb-20">
          <div className="rounded border border-white/10 bg-[#1B2A36] p-8 shadow-xl md:p-12">
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              Our Mission
            </h2>
            <p className="mt-4 leading-relaxed text-white/70">
              To make professional-grade trading accessible to everyone. We combine
              transparent pricing, reliable execution, and an intuitive interface
              so you can focus on what matters—your strategy and your results.
            </p>
          </div>
        </section>

        <section>
          <h2 className="mb-8 text-2xl font-bold text-white md:text-3xl">
            Key Advantages
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {advantages.map((item) => (
              <div
                key={item.title}
                className="rounded border border-white/10 bg-[#1B2A36] p-6 shadow-xl transition-all hover:border-primary/20 hover:shadow-glow-soft"
              >
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
