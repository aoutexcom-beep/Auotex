const steps = [
  {
    number: "01",
    title: "Create Account",
    description:
      "Sign up in minutes with email. Verify your identity and fund your account securely.",
  },
  {
    number: "02",
    title: "Select Market",
    description:
      "Choose from 400+ instruments including forex, crypto, and commodities.",
  },
  {
    number: "03",
    title: "Execute Trades",
    description:
      "Place orders with one click. Monitor positions in real time and manage risk.",
  },
];

export default function HowItWorks() {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-5 md:px-6">
        <div className="mb-8 text-center sm:mb-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            How It Works
          </h2>
          <p className="mt-2 text-white/60 sm:mt-3">
            Get started in three simple steps.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="group relative overflow-hidden rounded border border-white/10 bg-dark-card/60 p-6 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-glow-soft sm:p-8"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary/50 bg-primary/10 text-base font-bold text-primary transition-all group-hover:scale-105 group-hover:border-primary group-hover:bg-primary/20 group-hover:shadow-glow-soft sm:h-14 sm:w-14 sm:text-lg">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-white/60">
                {step.description}
              </p>
              {index < steps.length - 1 && (
                <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 text-white/20 md:block lg:right-0">
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
