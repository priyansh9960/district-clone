import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Banner = ({ images, mode = 'carousel' }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollRef = useRef(null);

  const isStatic = mode === 'static';
  const isSwiper = mode === 'swiper';

  const slides = useMemo(() => {
    if (Array.isArray(images) && images.length > 0) {
      return images.slice(0, 5);
    }
    return [
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=400&fit=crop',
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&h=400&fit=crop',
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&h=400&fit=crop',
      'https://images.unsplash.com/photo-1478146897152-ef72466e1e4c?w=1200&h=400&fit=crop',
      'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=1200&h=400&fit=crop'
    ];
  }, [images]);

  const scrollBy = (direction) => {
    if (isStatic || slides.length <= 1) return;
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth;
    const newPosition = direction === 'left' 
      ? el.scrollLeft - amount 
      : el.scrollLeft + amount;
    el.scrollTo({ left: newPosition, behavior: 'smooth' });
    const slideIndex = Math.round(newPosition / el.clientWidth);
    setCurrentSlide(Math.max(0, Math.min(slideIndex, slides.length - 1)));
  };

  useEffect(() => {
    if (isStatic || slides.length <= 1) return;
    const el = scrollRef.current;
    if (!el) return;
    const handleScroll = () => {
      const slideIndex = Math.round(el.scrollLeft / el.clientWidth);
      setCurrentSlide(slideIndex);
    };
    el.addEventListener('scroll', handleScroll);
    return () => el.removeEventListener('scroll', handleScroll);
  }, [slides.length, isStatic]);

  useEffect(() => {
    if (isStatic || slides.length <= 1) return;
    const interval = setInterval(() => {
      const el = scrollRef.current;
      if (!el) return;
      const nextSlide = (currentSlide + 1) % slides.length;
      el.scrollTo({ left: nextSlide * el.clientWidth, behavior: 'smooth' });
      setCurrentSlide(nextSlide);
    }, 5000);
    return () => clearInterval(interval);
  }, [currentSlide, slides.length, isStatic]);

  const goToSlide = (index) => {
    if (isStatic || slides.length <= 1) return;
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' });
    setCurrentSlide(index);
  };

  if (isSwiper) {
    return (
      <div className="banner-wrapper banner-swiper">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={slides.length > 1}
        >
          {slides.map((src, idx) => (
            <SwiperSlide key={idx}>
              <img
                src={src}
                alt={`Banner Slide ${idx + 1}`}
                className="banner-full-image"
                loading={idx === 0 ? 'eager' : 'lazy'}
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400"><rect width="1200" height="400" fill="%23E23744"/><text x="600" y="200" text-anchor="middle" dominant-baseline="middle" fill="%23ffffff" font-size="36">Banner</text></svg>';
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    );
  }

  return (
    <div className="banner-wrapper">
      <div className="banner">
        <div className="banner-carousel">
          {!isStatic && slides.length > 1 && (
            <button className="banner-nav banner-nav-left" onClick={() => scrollBy('left')} aria-label="Previous slide">‹</button>
          )}
          <div className="banner-slides" ref={scrollRef}>
            {slides.map((src, idx) => (
              <div className="banner-slide" key={idx}>
                <img
                  src={src}
                  alt={`Banner Slide ${idx + 1}`}
                  className="banner-full-image"
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400"><rect width="1200" height="400" fill="%23E23744"/><text x="600" y="200" text-anchor="middle" dominant-baseline="middle" fill="%23ffffff" font-size="36">Banner</text></svg>';
                  }}
                />
              </div>
            ))}
          </div>
          {!isStatic && slides.length > 1 && (
            <button className="banner-nav banner-nav-right" onClick={() => scrollBy('right')} aria-label="Next slide">›</button>
          )}
        </div>
        {!isStatic && slides.length > 1 && (
          <div className="banner-indicators">
            {slides.map((_, idx) => (
              <button
                key={idx}
                className={`banner-indicator ${idx === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Banner;
