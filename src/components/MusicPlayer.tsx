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

  // We need to set the audio ref in a useEffect to avoid hydration issues
  useEffect(() => {
    if (typeof Audio !== "undefined") {
      const audio = new Audio('/soft-piano.mp3');
      audio.loop = true;
      audio.autoplay = true;
      audio.muted = true;
      audioRef.current = audio;
      
      // Attempt to play on mount, will be silent if muted
      audio.play().catch(error => console.info("User interaction needed to play audio.", error));

      return () => {
        audio.pause();
        audioRef.current = null;
      };
    }
  }, []);

  const toggleMute = () => {
    if (audioRef.current) {
      const currentlyMuted = !audioRef.current.muted;
      audioRef.current.muted = currentlyMuted;
      setIsMuted(currentlyMuted);
      if (!currentlyMuted) {
        audioRef.current.play().catch(error => console.error("Audio playback failed:", error));
      }
    }
  };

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
