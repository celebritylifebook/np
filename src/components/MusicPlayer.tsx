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
    // Ensure this runs only on the client
    if (typeof window !== "undefined") {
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
    const audio = audioRef.current;
    if (!audio) return;
  
    if (!hasInteracted) {
      setHasInteracted(true);
      // Attempt to play to see if autoplay is allowed.
      audio.play().then(() => {
        // If play succeeds, we are not muted.
        setIsMuted(false);
        audio.muted = false;
      }).catch(error => {
        // Autoplay was blocked. We will stay in a muted state visually.
        // The user will need to click again to unmute after this initial interaction.
        console.error("Audio autoplay was prevented.", error);
        setIsMuted(true);
        audio.muted = true;
      });
    } else {
      const currentlyMuted = !audio.muted;
      audio.muted = currentlyMuted;
      setIsMuted(currentlyMuted);
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // This component will not render if Audio is not available (e.g. during SSR)
  if (typeof Audio === 'undefined') {
    return null;
  }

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
