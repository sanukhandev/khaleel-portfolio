"use client";

import Image from "next/image";
import { CLIENT_LOGOS } from "@/data/portfolio";
import { cn } from "@/lib/cn";

export function ClientMarquee() {
  const repeated = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section aria-label="Client brands" className="w-full py-6">
      <div className="container-portfolio relative overflow-hidden">
        {/* Left & Right White Fade Masks matching Figma 86px gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 lg:w-[86px] bg-gradient-to-r from-white via-white/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 lg:w-[86px] bg-gradient-to-l from-white via-white/80 to-transparent"
        />

        {/* Isolated LTR track so marquee runs smoothly in both LTR and RTL */}
        <div dir="ltr" className="overflow-hidden">
          <div className="animate-marquee items-center gap-16 lg:gap-[119px]">
            {repeated.map((logo, idx) => (
              <div
                key={`${logo.id}-${idx}`}
                className="flex h-[74px] w-[158px] shrink-0 items-center justify-center"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  style={{ width: logo.width, height: logo.height }}
                  className={cn(
                    logo.fit === "fill" ? "object-fill" : "object-contain",
                    "transition-opacity duration-300 hover:opacity-100",
                    logo.opacityClass
                  )}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
