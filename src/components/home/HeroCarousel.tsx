"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import { HOME } from "@/data/sections";

/**
 * Full-bleed hero using the shadcn carousel engine (Embla) plus its autoplay
 * plugin, with a fade transition so the roof photos crossfade in place.
 * The current slide, the one fading out, and the next one are loaded, so the
 * full project set can rotate without requesting every photo on first paint.
 */
export function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 50 }, [
    Fade(),
    Autoplay({ delay: 6500, stopOnInteraction: false }),
  ]);
  const [selected, setSelected] = useState(0);
  const count = HOME.heroSlides.length;

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const previous = (selected - 1 + count) % count;
  const next = (selected + 1) % count;

  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="h-full overflow-hidden" ref={emblaRef}>
        <div className="flex h-full">
          {HOME.heroSlides.map((slide, index) => {
            const load =
              index === 0 || index === previous || index === selected || index === next;
            return (
              <div key={slide.src} className="relative h-full min-w-0 flex-[0_0_100%]">
                {load ? (
                  <Image
                    src={slide.src}
                    alt=""
                    fill
                    priority={index === 0}
                    fetchPriority={index === 0 ? "high" : "low"}
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes="100vw"
                    quality={80}
                    className="object-cover"
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-black/15" />
    </div>
  );
}
