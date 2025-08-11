
"use client";

import { useState } from 'react';
import { FutureChapter } from '@/components/FutureChapter';
import { InteractiveIntro } from '@/components/InteractiveIntro';
import { StoryChapter } from '@/components/StoryChapter';

const chapters = [
  {
    text: 'Are you a magician? Because whenever I look at you, everyone else disappears.',
  },
  {
    text: 'I’m not a photographer, but I can definitely picture us together.',
  },
  {
    text: 'Do you have a map? I just got lost in your eyes.',
  },
  {
    text: 'If you were a vegetable, you’d be a cute-cumber.',
  },
  {
    text: 'Aside from being gorgeous, what do you do for a living?',
  },
  {
    text: 'Do you believe in love at first sight, or should I walk by again?',
  },
  {
    text: 'I was wondering if you had an extra heart. Mine was just stolen.',
  },
  {
    text: 'Are you tired? Because you\'ve been running through my mind all day.',
  },
  {
    text: 'My friends bet me I couldn\'t talk to the prettiest person here. Want to use their money to buy drinks?',
  },
  {
    text: 'Well, here I am. What are your other two wishes?',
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
