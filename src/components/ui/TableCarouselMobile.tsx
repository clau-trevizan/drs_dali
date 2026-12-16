import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { MobileCardNavigation } from './MobileCardNavigation';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface TableCarouselMobileProps {
  images: { src: string; alt?: string }[];
  className?: string;
}

export function TableCarouselMobile({ images, className = '' }: TableCarouselMobileProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = images.length;
  const [navHidden, setNavHidden] = useState(false);

  return (
    <div className={`lg:hidden ${className}`}>
      <Swiper
        modules={[Navigation, Pagination]}
        onSwiper={(swiper) => { swiperRef.current = swiper; setNavHidden(swiper.isLocked); }}
        onSlideChange={(swiper) => setActiveSlide(swiper.activeIndex)}
        onResize={(swiper) => setNavHidden(swiper.isLocked)}
        spaceBetween={0}
        slidesPerView={1}
        className="w-full"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <div className="w-full">
              <img 
                src={image.src} 
                alt={image.alt || `Tabela - Parte ${index + 1}`}
                className="w-full h-auto"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {!navHidden && (
        <MobileCardNavigation swiperRef={swiperRef} active={activeSlide} count={totalSlides} />
      )}
    </div>
  );
}
