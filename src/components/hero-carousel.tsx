
"use client";

import * as React from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

export function HeroCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  const heroImages = PlaceHolderImages.filter(img => img.id.startsWith('hero-'));

  if (heroImages.length === 0) {
    // Fallback in case images are not loaded
    return (
         <div className="relative aspect-[16/9] w-full md:aspect-[21/9] bg-muted"></div>
    )
  }

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
    >
      <CarouselContent>
        {heroImages.map((image) => (
          <CarouselItem key={image.id}>
              <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={image.imageHint}
                  priority={image.id === 'hero-1'}
                />
                <div className="absolute inset-0 bg-black/20" />
              </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
