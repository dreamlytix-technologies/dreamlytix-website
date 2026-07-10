"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, ArrowLeft } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#030712] px-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 ai-grid opacity-15" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-red-600/[0.04] rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 text-center max-w-md">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          Something went wrong
        </h1>
        <p className="text-gray-500 text-[15px] leading-relaxed mb-8">
          An unexpected error occurred. Please try again, or head back to the
          home page.
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={reset}
            className="group inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 text-sm font-semibold rounded-xl transition-all duration-300 hover:bg-gray-100 hover:shadow-xl hover:shadow-white/5 active:scale-[0.99]"
          >
            <RotateCcw className="w-4 h-4 group-hover:-rotate-45 transition-transform" />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 border border-gray-800 text-gray-300 text-sm font-semibold rounded-xl transition-all duration-300 hover:border-gray-600 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}
