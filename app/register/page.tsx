// Path: app/register/page.tsx

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // UI States
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (res.ok && data.user) {
        setSuccess(true);
        // Add a slight delay so the user can read the success message before redirecting
        setTimeout(() => {
          router.push("/login");
        }, 1500);
      } else {
        setError(data.error || "Registration failed. Please try again.");
        setLoading(false);
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.05)] border border-slate-100 relative overflow-hidden">
        
        {/* Subtle Background Accent */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-orange-600/5 blur-[40px] rounded-full pointer-events-none" />

        {/* HEADER */}
        <div className="text-center mb-10 relative z-10">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">
            Create Account
          </h1>
          <p className="text-slate-500">
            Join Construction Zone and start building your premium library.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5 relative z-10">
          
          {/* ERROR STATE */}
          {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-semibold text-center border border-red-100 animate-in fade-in zoom-in duration-300">
              {error}
            </div>
          )}

          {/* SUCCESS STATE */}
          {success && (
            <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl text-sm font-semibold text-center border border-emerald-100 animate-in fade-in zoom-in duration-300 flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Account created! Redirecting to login...
            </div>
          )}

          {/* NAME INPUT */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              required
              className="w-full border border-slate-200 bg-slate-50 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-600 focus:bg-white transition-all placeholder:text-slate-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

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
            <label className="text-sm font-semibold text-slate-700 ml-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              required
              minLength={6}
              className="w-full border border-slate-200 bg-slate-50 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-600 focus:bg-white transition-all placeholder:text-slate-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading || success}
            className="w-full bg-slate-950 text-white py-4 mt-2 rounded-xl font-bold hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-600/20 active:scale-[0.98] transition-all duration-300 disabled:opacity-70 disabled:pointer-events-none flex justify-center items-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating Account...
              </>
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        {/* LOGIN REDIRECT */}
        <p className="text-center text-slate-500 mt-8 text-sm relative z-10">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-slate-900 hover:text-orange-600 transition-colors">
            Sign in here
          </Link>
        </p>

      </div>
    </div>
  );
}