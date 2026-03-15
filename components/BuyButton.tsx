// Path: components/BuyButton.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BuyButton({ productId }: { productId: number }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleBuy = async () => {
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }), // Removed the dummy userId: 1
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Success! Added to your library.");
        setTimeout(() => {
          router.push("/dashboard");
          router.refresh();
        }, 1500);
      } else if (res.status === 401) {
        // Automatically redirect to login if an unauthenticated user tries to buy
        router.push("/login");
      } else {
        setMessage(data.error || "Checkout failed");
        setLoading(false);
      }
    } catch (error) {
      setMessage("An unexpected error occurred.");
      setLoading(false);
    }
  };

  return (
    <div className="w-full sm:w-auto flex flex-col items-start sm:items-center gap-2">
      <button
        onClick={handleBuy}
        disabled={loading || message.includes("Success")}
        className="w-full sm:w-auto bg-slate-950 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-600 hover:shadow-lg transition-all duration-300 active:scale-95 disabled:opacity-50 flex justify-center items-center"
      >
        {loading ? (
          <span className="animate-pulse">Processing...</span>
        ) : message.includes("Success") ? (
          "Authorized"
        ) : (
          "Buy Now"
        )}
      </button>
      
      {/* Polished Inline Status Message */}
      {message && (
        <span className={`text-sm font-bold ${message.includes("Success") ? "text-emerald-600" : "text-red-600"}`}>
          {message}
        </span>
      )}
    </div>
  );
}