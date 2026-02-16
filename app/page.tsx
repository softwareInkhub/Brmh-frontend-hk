import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col items-center justify-center p-8" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.5)), url('/background.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div className="flex items-center gap-2 mb-8">
        <div className="w-12 h-12 rounded-xl bg-violet-500/90 flex items-center justify-center">
          <span className="text-white font-bold text-2xl ">B</span>
        </div>
        <span className="text-white font-bold text-3xl">BRMH.ai</span>
      </div>
      <h1 className="text-4xl font-bold text-white text-center mb-2">Welcome to BRMH</h1>
      <p className="text-slate-400 text-center max-w-md mb-10">
        Create APIs, endpoints, and test them — powered by developers. Sign in or create an account to get started.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/auth/login"
          className="px-8 py-3 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-center transition-all"
        >
          Sign In
        </Link>
        <Link
          href="/auth/signup"
          className="px-8 py-3 rounded-lg border border-slate-500/60 bg-slate-800/50 hover:bg-slate-700/50 text-white font-semibold text-center transition-all"
        >
          Create Account
        </Link>
      </div>
    </main>
  );
}
