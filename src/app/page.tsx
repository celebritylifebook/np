
"use client";

import { useState } from 'react';
import { FutureChapter } from '@/components/FutureChapter';
import { InteractiveIntro } from '@/components/InteractiveIntro';
import { StoryChapter } from '@/components/StoryChapter';

const chapters = [
  {
    text: 'The day we first met, a new chapter began.',
  },
  {
    text: 'Our first adventure together, etched in my memory.',
  },
  {
    text: 'Lost in laughter and city lights.',
  },
  {
    text: 'Finding serenity in shared moments, and in each other.',
  },
  {
    text: 'A quiet moment, a loud heartbeat.',
  },
  {
    text: 'Celebrating milestones, big and small.',
  },
  {
    text: 'Building something special, one memory at a time.',
  },
  {
    text: 'Through every moment, by your side.',
  },
  {
    text: 'A promise whispered under the stars.',
  },
  {
    text: 'Today, and all of our tomorrows.',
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
          {chapters.map((chapter, index) => (
            <StoryChapter
              key={index}
              text={chapter.text}
            />
          ))}
          <FutureChapter />
        </>
      )}
    </main>
  );
}
