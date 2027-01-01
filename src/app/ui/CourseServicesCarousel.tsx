'use client';

import { useRef, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type CourseServicesCarouselProps = {
  children: ReactNode;
  title: string;
};

export default function CourseServicesCarousel({ children, title }: CourseServicesCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({
      left: direction * track.clientWidth * 0.85,
      behavior: 'smooth',
    });
  };

  return (
    <div className="popular-carousel">
      <div className="popular-carousel-heading">
        <h2 className="hero-courses-title">{title}</h2>
        <div className="popular-carousel-controls">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous courses and services">
            <ChevronLeft size={18} />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next courses and services">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div className="popular-carousel-track" ref={trackRef} role="region" aria-label="Popular courses and services">
        {children}
      </div>
    </div>
  );
}
