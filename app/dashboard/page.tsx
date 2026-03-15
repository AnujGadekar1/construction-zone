// Path: app/dashboard/page.tsx
import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import ProductImage from "@/components/ProductImage";
import LogoutButton from "@/components/LogoutButton";

export default async function DashboardPage() {
  // 1. Authenticate the session
  const session = await getSessionUser();
  
  if (!session) {
    redirect("/login");
  }

  // 2. Fetch User Profile and Purchases in parallel for speed
  const [user, purchases] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.userId } }),
    prisma.purchase.findMany({
      where: { userId: session.userId },
      include: { product: true }
    })
  ]);

  if (!user) return redirect("/login");

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        
        {/* PROFILE SECTION */}
        <div className="mb-12 bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="h-20 w-20 rounded-full bg-slate-900 text-white flex items-center justify-center text-3xl font-bold uppercase shadow-lg">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
              <p className="text-slate-500">{user.email}</p>
            </div>
          </div>
          <LogoutButton />
        </div>

        {/* DASHBOARD HEADER */}
        <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-2">
              Your <span className="text-orange-600">Library.</span>
            </h1>
          </div>
          <Link 
            href="/store"
            className="inline-flex items-center justify-center px-6 py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
          >
            Browse More Assets
          </Link>
        </header>

        {/* PURCHASED PRODUCTS GRID */}
        {purchases.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-[2rem] border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">No purchases yet</h2>
            <p className="text-slate-500 mb-8 max-w-md mx-auto">
              When you acquire premium blueprints or guides, they will securely appear here for unlimited downloading.
            </p>
            <Link 
              href="/store"
              className="inline-block bg-orange-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-500 transition-colors"
            >
              Go to Store
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {purchases.map((item: any) => (
              <div
                key={item.id}
                className="group flex flex-col bg-white rounded-[1.5rem] p-5 border border-slate-100 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.05)] transition-all duration-300"
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-100 mb-5">
                  <ProductImage 
                    src={item.product.thumbnail} 
                    alt={item.product.title} 
                  />
                </div>

                <div className="flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-slate-900 line-clamp-1 mb-1">
                    {item.product.title}
                  </h3>
                  <p className="text-sm text-slate-500 mb-6">Purchased Item</p>

                  <a
                    href={`/api/download?productId=${item.product.id}`}
                    className="mt-auto w-full flex items-center justify-center gap-2 bg-slate-950 text-white py-3.5 px-4 rounded-xl font-semibold hover:bg-orange-600 hover:shadow-lg transition-all duration-300 active:scale-95"
                  >
                    Download Resource
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}