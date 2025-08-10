
"use client";

import { useState } from 'react';
import { FutureChapter } from '@/components/FutureChapter';
import { PhotoSection } from '@/components/PhotoSection';
import { InteractiveIntro } from '@/components/InteractiveIntro';

const photos = [
  {
    imageUrl: 'https://placehold.co/1080x1920.png',
    caption: 'The day we first met, a new chapter began.',
    imageHint: 'couple meeting',
  },
  {
    imageUrl: 'https://placehold.co/1080x1920.png',
    caption: 'Our first adventure together, etched in my memory.',
    imageHint: 'couple adventure',
  },
  {
    imageUrl: 'https://placehold.co/1080x1920.png',
    caption: 'Lost in laughter and city lights.',
    imageHint: 'couple laughing',
  },
  {
    imageUrl: 'https://placehold.co/1080x1920.png',
    caption: 'Finding serenity in nature, and in each other.',
    imageHint: 'couple nature',
  },
  {
    imageUrl: 'https://placehold.co/1080x1920.png',
    caption: 'A quiet moment, a loud heartbeat.',
    imageHint: 'quiet moment',
  },
  {
    imageUrl: 'https://placehold.co/1080x1920.png',
    caption: 'Celebrating milestones, big and small.',
    imageHint: 'couple celebration',
  },
  {
    imageUrl: 'https://placehold.co/1080x1920.png',
    caption: 'Building our home, one memory at a time.',
    imageHint: 'couple home',
  },
  {
    imageUrl: 'https://placehold.co/1080x1920.png',
    caption: 'Through every season, by your side.',
    imageHint: 'couple seasons',
  },
  {
    imageUrl: 'https://placehold.co/1080x1920.png',
    caption: 'A promise whispered under the stars.',
    imageHint: 'couple promise',
  },
  {
    imageUrl: 'https://placehold.co/1080x1920.png',
    caption: 'Today, and all of our tomorrows.',
    imageHint: 'couple future',
  },
];

export default function Home() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <main className="bg-background">
      {!introFinished ? (
        <InteractiveIntro onFinished={() => setIntroFinished(true)} />
      ) : (
        <>
          {photos.map((photo, index) => (
            <PhotoSection
              key={index}
              imageUrl={photo.imageUrl}
              caption={photo.caption}
              alt={`Photo ${index + 1}: ${photo.caption}`}
              imageHint={photo.imageHint}
            />
          ))}
          <FutureChapter />
        </>
      )}
    </main>
  );
}
