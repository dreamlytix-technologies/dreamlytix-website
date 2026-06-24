import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#030712] px-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 ai-grid opacity-15" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/[0.05] rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 text-center max-w-md">
        <p className="text-7xl sm:text-8xl font-bold gradient-text leading-none mb-4">
          404
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          Page not found
        </h1>
        <p className="text-gray-500 text-[15px] leading-relaxed mb-8">
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved.
        </p>
        <Link
          href="/"
          className="group inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 text-sm font-semibold rounded-xl transition-all duration-300 hover:bg-gray-100 hover:shadow-xl hover:shadow-white/5 active:scale-[0.99]"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to home
        </Link>
      </div>
    </section>
  );
}
