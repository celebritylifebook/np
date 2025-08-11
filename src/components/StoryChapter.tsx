
"use client";

import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface StoryChapterProps {
  text: string;
}

export function StoryChapter({ text }: StoryChapterProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const currentRef = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.5,
      }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative flex h-screen w-full items-center justify-center p-8 text-center opacity-0 transition-opacity duration-1000',
        isVisible && 'opacity-100'
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <p className="z-10 max-w-2xl font-headline text-3xl text-foreground md:text-4xl">
        {text}
      </p>
    </section>
  );
}
