"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface PhotoSectionProps {
  imageUrl: string;
  caption: string;
  alt: string;
  imageHint: string;
}

export function PhotoSection({
  imageUrl,
  caption,
  alt,
  imageHint,
}: PhotoSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);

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
        threshold: 0.2,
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

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const { top, height } = sectionRef.current.getBoundingClientRect();
        const sectionCenter = top + height / 2;
        const screenCenter = window.innerHeight / 2;
        const distance = screenCenter - sectionCenter;
        setParallaxY(distance * 0.1);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [parallaxY]);

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative h-screen w-full overflow-hidden opacity-0',
        isVisible && 'animate-fade-in'
      )}
    >
      <Image
        src={imageUrl}
        alt={alt}
        fill
        className="object-cover transition-transform duration-300 ease-out"
        quality={80}
        sizes="100vw"
        style={{ transform: `scale(1.15) translateY(${parallaxY}px)` }}
        data-ai-hint={imageHint}
      />
      <div className="absolute inset-0 bg-black/10" />
      <div className="absolute bottom-0 left-0 w-full bg-black/50 p-6 backdrop-blur-sm md:p-8">
        <p className="font-headline text-lg tracking-wide text-white/90 md:text-xl lg:text-2xl text-center">
          {caption}
        </p>
      </div>
    </section>
  );
}
