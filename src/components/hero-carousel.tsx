"use client";

import * as React from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { useData } from "@/hooks/use-data";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";

export function HeroCarousel() {
  const { heroImages, loading } = useData();
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  if (loading) {
    return (
        <div className="relative aspect-video w-full">
            <Skeleton className="w-full h-full" />
        </div>
    )
  }

  if (heroImages.length === 0) {
    return (
         <div className="relative aspect-video w-full bg-muted"></div>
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
        {heroImages.map((image, index) => (
          <CarouselItem key={image.id}>
              <div className="relative aspect-video w-full">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={image.imageHint}
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-black/20" />
              </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
