import type { RefObject } from 'react';
import type { Swiper } from 'swiper';
import arrowSlide from '@/assets/arrow-slide.svg';
import { useTranslation } from '@/hooks/useTranslation';

interface MobileCardNavigationProps {
  swiperRef: RefObject<Swiper | null>;
  active: number;
  count: number;
}

export function MobileCardDots({ swiperRef, active, count }: MobileCardNavigationProps) {
  const { t } = useTranslation();

  return (
    <div className="flex gap-2 max-[359px]:gap-1">
      {Array.from({ length: count }, (_, index) => (
        <button
          type="button"
          key={index}
          aria-label={t('carousel.goTo').replace('{number}', String(index + 1))}
          aria-current={active === index ? 'true' : undefined}
          onClick={() => swiperRef.current?.slideTo(index)}
          className="flex h-10 items-center transition-opacity hover:opacity-80"
        >
          <span className={`h-3 w-3 rounded-[5px] ${active === index ? 'bg-[#274B41]' : 'bg-[#69C0AC]'}`} />
        </button>
      ))}
    </div>
  );
}

export function MobileCardNavigation({ swiperRef, active, count }: MobileCardNavigationProps) {
  const { t } = useTranslation();

  return (
    <div className="mt-8 flex items-center justify-center gap-4 max-[359px]:gap-2">
      <button
        type="button"
        disabled={active === 0}
        onClick={() => swiperRef.current?.slidePrev()}
        className="min-w-0 rotate-180 transition-opacity disabled:opacity-60"
      >
        <img src={arrowSlide} alt={t('carousel.previous')} className="w-[66px] h-auto" />
      </button>
      <MobileCardDots swiperRef={swiperRef} active={active} count={count} />
      <button
        type="button"
        disabled={active === count - 1}
        onClick={() => swiperRef.current?.slideNext()}
        className="min-w-0 transition-opacity disabled:opacity-60"
      >
        <img src={arrowSlide} alt={t('carousel.next')} className="w-[66px] h-auto" />
      </button>
    </div>
  );
}
