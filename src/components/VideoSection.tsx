import { site } from "@/content/site";

export function VideoSection() {
  const { video } = site;
  return (
    <section id="video" className="bg-white py-16 scroll-mt-20">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <span className="text-brand font-bold text-sm uppercase tracking-wider">Gözünüzle Görün</span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-black text-ink">Leke Mi? Dert Etme!</h2>
        <p className="mt-3 text-muted max-w-2xl mx-auto">
          Limon Ruhu&apos;nun inatçı lekeleri nasıl çözdüğünü tanıtım videomuzda izleyin.
        </p>
        <div className="mt-8 relative rounded-2xl overflow-hidden shadow-soft ring-1 ring-sky-deep/40 aspect-video">
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
