import Link from "next/link";

export const metadata = {
  title: "Sign Up | Aoutex",
  description: "Create your Aoutex trading account.",
};

export default function SignUpPage() {
  return (
    <main className="min-h-[80vh] py-20 md:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="flex justify-center">
          <div className="w-full max-w-md rounded border border-white/10 bg-[#1B2A36] p-8 shadow-xl">
            <h1 className="text-2xl font-bold text-white">Create Account</h1>
            <p className="mt-1 text-sm text-white/60">
              Join Aoutex and start trading global markets.
            </p>

            <form className="mt-8 space-y-6" action="#" method="post">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-white/80"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="mt-2 w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-white/80"
                >
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="mt-2 w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-white/80"
                >
                  Confirm password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="mt-2 w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded bg-primary py-3.5 font-semibold text-white shadow-lg transition-all hover:bg-primary/90 hover:shadow-glow"
              >
                Create Account
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-white/60">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-primary hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
