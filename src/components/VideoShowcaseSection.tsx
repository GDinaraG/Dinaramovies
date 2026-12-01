import React, { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Film, Play } from 'lucide-react';

const videos = [
  { id: '456239168', title: 'Тайна дома с часами / The House with a Clock' },
  { id: '456239159', title: 'Проклятие Бридж-Холлоу / The Curse of Bridge Hollow' },
  { id: '456239133', title: 'Гравити Фолз / Gravity Falls', start: '1m56s' },
  { id: '456239125', title: 'Лощина / The Hollow', start: '2m48s' },
  { id: '456239045', title: 'Ужастики / Goosebumps' },
  { id: '456239030', title: 'Неисправимый Рон / Ron\'s Gone Wrong' },
  { id: '456239040', title: 'Астрокид / Astro Kid', start: '2m7s' }
];

function videoUrl(id: string, start?: string, autoplay = false) {
  const time = start ? `&t=${start}` : '';
  return `https://vkvideo.ru/video_ext.php?oid=-226899370&id=${id}${time}&autoplay=${autoplay ? 1 : 0}&loop=1`;
}

export function VideoShowcaseSection() {
  const [paused, setPaused] = useState(false);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [viewportRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });

  const slide = (direction: -1 | 1) => {
    if (!emblaApi) return;
    if (direction === -1) emblaApi.scrollPrev();
    else emblaApi.scrollNext();
  };

  useEffect(() => {
    if (paused || !emblaApi) return;
    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused, emblaApi]);

  return (
    <section id="videos" className="movie-videos-section">
      <div className="movie-videos-heading">
        <span className="movie-videos-heading__icon" aria-hidden="true"><Film size={22} /></span>
        <h2>Загляните внутрь занятий</h2>
      </div>

      <div
        className="movie-video-strip"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
      >
        <button className="movie-video-nav movie-video-nav--left" type="button" onClick={() => slide(-1)} aria-label="Предыдущее видео">
          <ChevronLeft size={24} />
        </button>

        <div ref={viewportRef} className="movie-video-viewport" onPointerDown={() => setPaused(true)}>
          <div className="movie-video-rail">
            {videos.map((video) => (
              <article className={`movie-video-card${activeVideo === video.id ? ' is-video-active' : ''}`} key={video.id}>
                <div className="movie-video-card__screen">
                  <iframe
                    src={videoUrl(video.id, video.start, activeVideo === video.id)}
                    title={video.title}
                    loading="lazy"
                    allow="encrypted-media; fullscreen; picture-in-picture; screen-wake-lock;"
                    allowFullScreen
                  />
                  {activeVideo !== video.id && (
                    <button
                      className="movie-video-card__drag-layer"
                      type="button"
                      aria-label={`Открыть видео «${video.title}»`}
                      onClick={() => {
                        setActiveVideo(video.id);
                        setPaused(true);
                      }}
                    >
                      <span className="movie-video-card__play" aria-hidden="true"><Play size={24} fill="currentColor" /></span>
                    </button>
                  )}
                </div>
                <h3>{video.title}</h3>
              </article>
            ))}
          </div>
        </div>

        <button className="movie-video-nav movie-video-nav--right" type="button" onClick={() => slide(1)} aria-label="Следующее видео">
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}
