// Path: app/login/page.tsx

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); // Clear previous errors
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.token) {
        // Set cookie with a 7-day expiration matching the JWT
        document.cookie = `token=${data.token}; path=/; max-age=604800`;
        
        router.push("/dashboard");
        router.refresh(); // Ensures the navbar and layout reflect the logged-in state
      } else {
        setError(data.error || "Invalid login credentials.");
        setLoading(false);
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.05)] border border-slate-100">
        
        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">
            Welcome Back
          </h1>
          <p className="text-slate-500">
            Enter your credentials to access your library.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          
          {/* INLINE ERROR MESSAGE */}
          {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-semibold text-center border border-red-100 animate-in fade-in zoom-in duration-300">
              {error}
            </div>
          )}

          {/* EMAIL INPUT */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              required
              className="w-full border border-slate-200 bg-slate-50 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-600 focus:bg-white transition-all placeholder:text-slate-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* PASSWORD INPUT */}
          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-sm font-semibold text-slate-700">
                Password
              </label>
              <a href="#" className="text-xs font-semibold text-orange-600 hover:text-orange-500 transition-colors">
                Forgot?
              </a>
            </div>
            <input
              type="password"
              placeholder="••••••••"
              required
              className="w-full border border-slate-200 bg-slate-50 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-600 focus:bg-white transition-all placeholder:text-slate-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-950 text-white py-4 rounded-xl font-bold hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-600/20 active:scale-[0.98] transition-all duration-300 disabled:opacity-70 disabled:pointer-events-none flex justify-center items-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Signing In...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* REGISTER REDIRECT */}
        <p className="text-center text-slate-500 mt-8 text-sm">
          Don't have an account?{" "}
          <Link href="/register" className="font-semibold text-slate-900 hover:text-orange-600 transition-colors">
            Create one now
          </Link>
        </p>

      </div>
    </div>
  );
}