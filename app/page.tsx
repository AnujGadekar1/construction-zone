// Path: app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 selection:bg-orange-100">
      
      {/* HERO SECTION: High-Contrast & Minimalist */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_50%_50%,rgba(255,115,0,0.05)_0%,rgba(255,255,255,0)_100%)]" />
        
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="inline-block py-1 px-3 mb-6 text-xs font-bold tracking-widest uppercase bg-orange-100 text-orange-700 rounded-full">
            Master the Craft
          </span>
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-slate-950 to-slate-600">
            Construction <span className="text-orange-600">Zone.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
            Bridge the gap between academic theory and real-world site execution with elite, practical construction intelligence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/store"
              className="w-full sm:w-auto px-8 py-4 bg-slate-950 text-white font-semibold rounded-xl hover:bg-orange-600 transition-all duration-300 shadow-xl shadow-slate-200"
            >
              Browse Premium Guides
            </Link>
            <Link
              href="#latest"
              className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-all"
            >
              Watch Latest Video
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURE/ABOUT SECTION: Grid-Based Modernism */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-y border-slate-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <div className="md:col-span-1">
            <h2 className="text-4xl font-bold tracking-tight mb-4">Real-World Expertise.</h2>
            <div className="h-1 w-20 bg-orange-500 rounded-full" />
          </div>
          <div className="md:col-span-2">
            <p className="text-xl text-slate-600 leading-relaxed">
              Construction Zone provides curated guides and step-by-step tutorials to help you master building planning, architecture, and project management—straight from the site to your screen.
            </p>
          </div>
        </div>
      </section>

      {/* VIDEO SECTION: Cinematic Presentation */}
      <section id="latest" className="max-w-7xl mx-auto px-6 py-24">
        <div className="relative p-4 bg-slate-50 rounded-[2.5rem] overflow-hidden">
          <div className="aspect-video relative overflow-hidden rounded-[1.5rem] shadow-2xl">
            <iframe
  className="absolute inset-0 w-full h-full"
  src="https://www.youtube.com/embed/00IJydxDICY"
  title="YouTube video player"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
/>
          </div>
          <div className="mt-8 text-center pb-4">
            <h3 className="text-2xl font-bold">Latest Masterclass</h3>
            <p className="text-slate-500">New techniques added weekly</p>
          </div>
        </div>
      </section>

      {/* CTA SECTION: Clean & Focused */}
      <section className="px-6 py-32">
        <div className="max-w-5xl mx-auto bg-slate-950 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-orange-600/20 blur-[80px] rounded-full" />
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Build Professionally?</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
            Download our industry-standard ebooks and templates today.
          </p>
          <Link
            href="/store"
            className="inline-block bg-orange-600 text-white px-10 py-5 rounded-2xl font-bold hover:bg-orange-500 transition-transform hover:scale-105 active:scale-95"
          >
            Access the Store
          </Link>
        </div>
      </section>

    </main>
  );
}