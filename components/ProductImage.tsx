"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductImageProps {
  src?: string | null;
  alt: string;
}

export default function ProductImage({ src, alt }: ProductImageProps) {
  // Fallback to placeholder if src is missing
  const [imgSrc, setImgSrc] = useState(src ? src : "/placeholder.png");
  const [loading, setLoading] = useState(true);

  const isPlaceholder = imgSrc === "/placeholder.png";

  return (
    <div className={`relative w-full h-full bg-slate-50 flex items-center justify-center ${loading ? "animate-pulse" : ""}`}>
      <Image
        src={imgSrc}
        alt={alt}
        fill
        unoptimized // <-- ADD THIS FLAG TO BYPASS THE ERROR
        className={`transition-opacity duration-500 ${
          loading ? "opacity-0" : "opacity-100"
        } ${isPlaceholder ? "object-contain p-12 opacity-60" : "object-cover group-hover:scale-110 transition-transform duration-700"}`}
        onLoadingComplete={() => setLoading(false)}
        onError={() => {
          setImgSrc("/placeholder.png");
          setLoading(false);
        }}
      />
    </div>
  );
}