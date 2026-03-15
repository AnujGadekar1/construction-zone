// Path: app/product/[id]/page.tsx
import React from "react";
import Link from "next/link";
import BuyButton from "@/components/BuyButton";
import ProductImage from "@/components/ProductImage";

// Added environment variable support and error handling
async function getProduct(id: string) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"}/api/products`, {
      cache: "no-store",
    });
    
    if (!res.ok) return null;
    
    const products = await res.json();
    return products.find((p: any) => p.id === Number(id));
  } catch (error) {
    console.error("Failed to fetch product:", error);
    return null;
  }
}

export default async function ProductPage({ params }: any) {
  const { id } = await params;
  const product = await getProduct(id);

  // WORLD-CLASS EMPTY STATE
  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50/50 flex flex-col items-center justify-center p-6">
        <div className="bg-white p-12 rounded-[2rem] border border-slate-100 shadow-sm text-center max-w-md w-full">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-4">Resource Not Found</h1>
          <p className="text-slate-500 mb-8">This blueprint or guide may have been removed or is no longer available.</p>
          <Link 
            href="/store"
            className="inline-flex items-center justify-center px-6 py-3 bg-slate-950 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors duration-300"
          >
            Return to Store
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 py-12 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* BREADCRUMB NAVIGATION */}
        <Link 
          href="/store" 
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-orange-600 transition-colors mb-8 group"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" viewBox="0 0 24 24" 
            strokeWidth={2.5} 
            stroke="currentColor" 
            className="w-4 h-4 transition-transform group-hover:-translate-x-1"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Resources
        </Link>

        {/* MAIN PRODUCT CARD (Split Layout) */}
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col md:flex-row">
          
          {/* IMAGE SECTION (Left on Desktop, Top on Mobile) */}
          <div className="md:w-1/2 relative bg-slate-100 border-b md:border-b-0 md:border-r border-slate-100">
            <div className="aspect-[4/3] md:aspect-auto md:h-full relative w-full overflow-hidden">
              <ProductImage 
                src={product.thumbnail} 
                alt={product.title} 
              />
            </div>
          </div>

          {/* CONTENT SECTION (Right on Desktop, Bottom on Mobile) */}
          <div className="md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col">
            
            {/* Category Badge */}
            <div className="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-widest rounded-full w-max mb-6">
              Premium {product.type || "Guide"}
            </div>
            
            {/* Title & Description */}
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
              {product.title}
            </h1>
            
            <p className="text-lg text-slate-600 leading-relaxed mb-10 flex-grow">
              {product.description}
            </p>

            {/* PRICING & ACTION BLOCK */}
            <div className="mt-auto border-t border-slate-100 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-1">
                  Total Investment
                </p>
                <p className="text-4xl font-extrabold text-slate-900">
                  ₹{product.price}
                </p>
              </div>
              
              <div className="w-full sm:w-auto flex-shrink-0">
                <BuyButton productId={product.id} />
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}