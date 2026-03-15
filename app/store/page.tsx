// Path: app/store/page.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image"; // Switched to Next.js Image for optimization
import ProductImage from "@/components/ProductImage";

async function getProducts() {
  // Recommendation: Use an environment variable for the base URL in production
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"}/api/products`, {
    cache: "no-store",
  });

  if (!res.ok) return [];
  return res.json();
}

export default async function StorePage() {
  // TEMPORARY UI-ONLY DATA
  const products = [
    {
      id: 1,
      title: "Advanced Foundation Blueprints",
      description: "Master the basics of structural integrity.",
      price: 999,
      type: "ebook",
      thumbnail: "/placeholder.png"
    },
    {
      id: 2,
      title: "Site Management Template",
      description: "Keep your construction site organized.",
      price: 1499,
      type: "bundle",
      thumbnail: "/placeholder.png"
    }
  ];

  return (
    // ... rest of your beautiful UI
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        
        {/* HEADER SECTION */}
        <header className="mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-4">
            Premium <span className="text-orange-600">Resources.</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl">
            Expert-grade blueprints, site management templates, and construction deep-dives designed for professionals.
          </p>
        </header>

        {/* PRODUCT GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product: any) => (
            <Link key={product.id} href={`/product/${product.id}`} className="group">
              <div className="relative h-full bg-white rounded-[2rem] overflow-hidden border border-slate-100 transition-all duration-500 hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] hover:-translate-y-2">
                

                
                {/* IMAGE CONTAINER */}
               <div className="relative aspect-[4/3] overflow-hidden">
  <ProductImage 
    src={product.thumbnail} 
    alt={product.title} 
  />
  
  {/* Floating Price Tag */}
  <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-sm">
    <span className="text-lg font-bold text-slate-900">₹{product.price}</span>
  </div>
</div>

                {/* CONTENT AREA */}
                <div className="p-8">
                  <div className="flex flex-col h-full">
                    <h2 className="text-2xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors duration-300 line-clamp-1">
                      {product.title}
                    </h2>
                    
                    <p className="text-slate-500 text-sm mt-3 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-400 group-hover:text-slate-600 transition-colors">
                        View Details
                      </span>
                      <div className="h-10 w-10 rounded-full bg-slate-950 flex items-center justify-center text-white transition-all duration-300 group-hover:bg-orange-600 group-hover:scale-110">
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          fill="none" viewBox="0 0 24 24" 
                          strokeWidth={2.5} 
                          stroke="currentColor" 
                          className="w-5 h-5"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}