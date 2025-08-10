"use client";

import { Heart } from 'lucide-react';

export function FutureChapter() {
  return (
    <section className="relative flex h-screen w-full flex-col items-center justify-center bg-background p-4 text-center">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/20" />
      <div className="z-10 flex flex-col items-center gap-12">
        <h2 className="font-headline text-4xl text-foreground text-glow md:text-6xl lg:text-7xl">
          I can’t wait to write the rest of this story with you.
        </h2>
        <Heart
          className="h-12 w-12 text-primary animate-pulse-slow md:h-16 md:w-16"
          fill="hsl(var(--primary))"
        />
      </div>
    </section>
  );
}
