import Image from "next/image";

const IMAGE_URL =
  "https://i.postimg.cc/wMNmvSFH/Chat-GPT-Image-Mar-11-2026-07-22-50-PM.png";

export default function ImageTextSection() {
  return (
    <section className="relative py-20 lg:py-24 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text column */}
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 tracking-tight">
              Trade Smarter With a Platform Built for You
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-6">
              Whether you&apos;re new to trading or an experienced trader, our platform
              gives you the tools and confidence to participate in global markets.
              Start with a demo account and scale at your own pace.
            </p>
            <p className="text-white/70 leading-relaxed">
              Advanced charting, instant execution, and a secure environment
              help you focus on what matters—making informed decisions and
              growing your skills.
            </p>
            <a
              href="/signup"
              className="inline-flex items-center justify-center mt-8 px-6 py-3 rounded bg-primary text-white font-semibold hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-glow"
            >
              Get Started
            </a>
          </div>
          {/* Image column */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative rounded overflow-hidden border border-white/10 bg-dark-card shadow-xl">
              <Image
                src={IMAGE_URL}
                alt="Trading platform overview"
                width={640}
                height={400}
                className="w-full h-auto object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
