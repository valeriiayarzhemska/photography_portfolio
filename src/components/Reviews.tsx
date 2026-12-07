import { ReviewsSlider } from '@/components/ReviewsSlider';

import type { Dictionary } from '@/content/types';
import { getPhotos } from '@/lib/photos';

/** Screenshots of client messages from photos-src/reviews/. */
export function Reviews({ t }: { t: Dictionary }) {
  const shots = getPhotos('reviews');
  if (shots.length === 0) {
    return null;
  }

  return (
    <section id="reviews" className="bg-mist py-20 md:py-32">
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 className="heading text-4xl md:text-5xl">{t.reviews.title}</h2>
          <p className="text-muted mt-5 leading-relaxed">{t.reviews.text}</p>
        </div>
        <div className="mt-10">
          <ReviewsSlider
            shots={shots}
            alts={shots.map((_, i) => t.reviews.alt(i + 1))}
            label={t.reviews.title}
            prevLabel={t.services.prev}
            nextLabel={t.services.next}
          />
        </div>
      </div>
    </section>
  );
}
