"use client";

import Image from "next/image";

type PhoneFrameProps = {
  readonly src: string;
  readonly alt: string;
};

export default function PhoneFrame({ src, alt }: PhoneFrameProps) {
  return (
    <div className="relative mx-auto w-[240px] sm:w-[260px] md:w-[280px] lg:w-[280px]">
      {/* Outer frame */}
      <div className="relative rounded-[2.75rem] bg-zinc-900 p-2 shadow-2xl ring-1 ring-white/10">
        {/* Inner bezel */}
        <div className="relative aspect-[9/19] overflow-hidden rounded-[2.25rem] bg-black">
          {/* Notch */}
          <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-zinc-900" />
          {/* Screenshot fills the bezel */}
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 639px) 240px, (max-width: 767px) 260px, (max-width: 1023px) 280px, 300px"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </div>
  );
}
