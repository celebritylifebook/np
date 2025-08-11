
"use client";

export function VideoChapter() {
  const videos = [
    { id: '9J38J6n6vc0', title: 'A special video for Peace (1)', caption: 'Words are great, but some things just leave you speechless...' },
    { id: 'm3sxmTRz9qY', title: 'A special video for Peace (2)', caption: 'And then there are the moments that take your breath away...' },
    { id: 'yMsF-9qYP2E', title: 'A special video for Peace (3)', caption: 'But this... this one is my favorite.' },
  ];

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 py-12 text-center">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
      <div className="z-10 flex w-full flex-col items-center gap-8">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {videos.map((video) => (
            <div key={video.id} className="flex w-full max-w-sm flex-col gap-4 items-center">
                <h2 className="font-headline text-2xl text-foreground text-glow px-4 min-h-16 flex items-center justify-center">
                    {video.caption}
                </h2>
                <div
                className="relative overflow-hidden rounded-lg shadow-2xl shadow-primary/20 w-full aspect-[9/16]"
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
