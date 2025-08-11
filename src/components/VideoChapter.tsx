
"use client";

export function VideoChapter() {
  const videos = [
    { id: '9J38J6n6vc0', title: 'A special video for Peace (1)' },
    { id: 'm3sxmTRz9qY', title: 'A special video for Peace (2)' },
  ];

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 text-center">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
      <div className="z-10 flex w-full flex-col items-center gap-8">
        <h2 className="font-headline text-3xl text-foreground text-glow px-4">
          Words are great, but some things just leave you speechless...
        </h2>
        <div className="flex flex-col md:flex-row gap-8">
          {videos.map((video) => (
            <div
              key={video.id}
              className="relative overflow-hidden rounded-lg shadow-2xl shadow-primary/20"
              style={{ width: '315px', height: '560px' }}
            >
              <iframe
                className="absolute top-0 left-0 h-full w-full"
                src={`https://www.youtube.com/embed/${video.id}?autoplay=1&mute=1&loop=1&playlist=${video.id}&controls=0&showinfo=0&rel=0`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={video.title}
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
