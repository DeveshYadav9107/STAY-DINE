"use client";

import React, { useState } from "react";
import { Mountain } from "lucide-react";

export default function SafeImage({
  src,
  alt,
  className = "",
  fallbackSubtitle = "Gavora Curated Sanctuary",
}) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#071A3A] via-[#0E2954] to-[#071A3A] text-center p-4 select-none ${className}`}
      >
        <div className="w-11 h-11 rounded-full bg-[#C9972B]/15 border border-[#C9972B]/40 flex items-center justify-center mb-2">
          <Mountain className="w-5 h-5 text-[#C9972B]" />
        </div>
        <p className="font-serif-luxury text-sm text-[#F5E8C2] font-medium line-clamp-1">
          {alt || "Gavora Stay & Dine"}
        </p>
        <p className="text-[11px] text-slate-300/80 mt-0.5">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      loading="lazy"
    />
  );
}
