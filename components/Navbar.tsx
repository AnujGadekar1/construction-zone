// Path: components/Navbar.tsx
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/80 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* BRANDING / LOGO */}
        <Link 
          href="/" 
          className="flex items-center gap-3 hover:opacity-90 transition-opacity group"
        >
          <div className="relative w-10 h-10 overflow-hidden rounded-lg">
            <Image 
              src="/logo.png" 
              alt="Construction Zone Logo" 
              fill
              className="object-contain transition-transform duration-300 group-hover:scale-105"
              sizes="40px"
            />
          </div>

          <span className="text-2xl font-extrabold tracking-tight text-slate-900 hidden sm:block">
            Construction <span className="text-orange-600">Zone.</span>
          </span>
        </Link>

        {/* PRIMARY NAVIGATION */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-orange-600 transition-colors">
            Home
          </Link>

          <Link href="/store" className="text-sm font-semibold text-slate-600 hover:text-orange-600 transition-colors">
            Store
          </Link>

          <Link href="/dashboard" className="text-sm font-semibold text-slate-600 hover:text-orange-600 transition-colors">
            Dashboard
          </Link>

          {/* NEW LINKS */}
          <Link href="/login" className="text-sm font-semibold text-slate-600 hover:text-orange-600 transition-colors">
            Login
          </Link>

          <Link href="/register" className="text-sm font-semibold text-slate-600 hover:text-orange-600 transition-colors">
            Register
          </Link>
        </nav>

        {/* RIGHT SIDE BUTTON */}
        <div className="flex items-center gap-4">

          <Link 
            href="/admin" 
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-slate-950 rounded-xl hover:bg-orange-600 transition-colors duration-300 shadow-sm hover:shadow-md"
          >
            Admin Access
          </Link>
          
          {/* Mobile Hamburger */}
          <button className="md:hidden p-2 text-slate-600 hover:text-orange-600 transition-colors">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2} 
              stroke="currentColor" 
              className="w-6 h-6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>

        </div>

      </div>
    </header>
  );
}