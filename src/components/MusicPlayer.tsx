"use client";

import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (typeof Audio !== "undefined") {
      const audio = new Audio('/soft-piano.mp3');
      audio.loop = true;
      audioRef.current = audio;
      
      return () => {
        audio.pause();
        audioRef.current = null;
      };
    }
  }, []);

  const toggleMute = () => {
    if (audioRef.current) {
      if (!hasInteracted) {
        setHasInteracted(true);
        // Autoplay is often blocked until user interaction.
        // We'll attempt to play here for the first time.
        audioRef.current.play().then(() => {
          const currentlyMuted = false;
          audioRef.current!.muted = currentlyMuted;
          setIsMuted(currentlyMuted);
        }).catch(error => console.error("Audio playback failed on first interaction:", error));
      } else {
        const currentlyMuted = !audioRef.current.muted;
        audioRef.current.muted = currentlyMuted;
        setIsMuted(currentlyMuted);
      }
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  return (
    <TooltipProvider>
      <div className="fixed bottom-4 right-4 z-50">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              onClick={toggleMute}
              className="h-12 w-12 rounded-full border-primary/50 bg-background/50 text-primary-foreground shadow-lg backdrop-blur-sm hover:bg-primary/80 hover:text-primary-foreground"
              aria-label={isMuted ? 'Unmute music' : 'Mute music'}
            >
              {isMuted ? (
                <VolumeX className="h-5 w-5" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>{isMuted ? 'Unmute' : 'Mute'}</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
