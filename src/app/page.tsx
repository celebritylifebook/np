
"use client";

import { useState } from 'react';
import { FutureChapter } from '@/components/FutureChapter';
import { InteractiveIntro } from '@/components/InteractiveIntro';
import { VideoChapter } from '@/components/VideoChapter';


export default function Home() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <main className="bg-background">
      {!introFinished ? (
        <InteractiveIntro onFinished={() => setIntroFinished(true)} />
      ) : (
        <>
          <VideoChapter />
          <FutureChapter />
        </>
      )}
    </main>
  );
}
