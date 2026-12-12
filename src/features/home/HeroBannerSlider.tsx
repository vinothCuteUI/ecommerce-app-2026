import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { HomeBanner } from '../../store/data/homeBanners'

interface HeroBannerSliderProps {
  slides: HomeBanner[]
  /** Autoplay delay in ms. 0 turns autoplay off. */
  interval?: number
  /** Index of the first slide shown */
  initialIndex?: number
}

const SWIPE_THRESHOLD = 50

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

const HeroBannerSlider: React.FC<HeroBannerSliderProps> = ({
  slides,
  interval = 5000,
  initialIndex = 0,
}) => {
  const [index, setIndex] = useState(initialIndex)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const count = slides.length

  const goTo = useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count]
  )

  // Autoplay. Stops while hovered/focused, when the tab is hidden, or for reduced-motion users.
  useEffect(() => {
    if (!interval || paused || count < 2 || prefersReducedMotion()) return
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count)
    }, interval)
    return () => window.clearInterval(id)
  }, [interval, paused, count])

  if (count === 0) return null

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') goTo(index + 1)
    if (e.key === 'ArrowLeft') goTo(index - 1)
  }

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > SWIPE_THRESHOLD) goTo(index + (dx < 0 ? 1 : -1))
    touchStartX.current = null
  }

  return (
    <section
      aria-roledescription='carousel'
      aria-label='Featured collections'
      className='relative w-full'
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
    >
      <div
        className='overflow-hidden '
        onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        <div
          className='flex transition-transform duration-700 ease-in-out motion-reduce:transition-none'
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => {
            const active = i === index
            const [line1, ...rest] = slide.title.split('\n')
            return (
              <div
                key={slide.id}
                role='group'
                aria-roledescription='slide'
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={!active}
                className='relative h-80 w-full shrink-0 sm:h-96 lg:h-120'
              >
                <img
                  src={slide.imageUrl}
                  alt={slide.imageAlt}
                  loading={i === initialIndex ? 'eager' : 'lazy'}
                  className='absolute inset-0 h-full w-full object-cover object-right'
                />
                {/* White fade on the left keeps the copy readable on any photo */}
                <div className='absolute inset-0 bg-linear-to-r from-white via-white/85 to-transparent sm:via-white/70 sm:to-60%' />

                <div className='container px-10 relative flex h-full flex-col justify-center sm:px-12 lg:px-10'>
                  {slide.eyebrow && (
                    <p className='text-eyebrow text-gray-900'>
                      {slide.eyebrow}
                    </p>
                  )}
                  <h2 className='mt-3 font-editorial text-5xl leading-[0.95] text-gray-950 sm:text-6xl lg:text-8xl'>
                    {line1}
                    {rest.map((line) => (
                      <span key={line} className='block'>
                        {line}
                      </span>
                    ))}
                  </h2>
                  {slide.subtitle && (
                    <p className='mt-4 text-[14px] sm:text-[17px] font-medium text-gray-800'>
                      {slide.subtitle}
                    </p>
                  )}
                  <div className='mt-6 sm:mt-8'>
                    <Link
                      to={slide.href}
                      tabIndex={active ? 0 : -1}
                      className='group inline-flex items-center gap-2 rounded-full bg-gray-950 px-6 py-3 text-[13px] sm:text-[14px] font-semibold text-white transition-colors hover:bg-gray-800'
                    >
                      {slide.ctaLabel ?? 'Shop Now'}
                      <ArrowRight
                        size={16}
                        className='transition-transform group-hover:translate-x-0.5'
                      />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {count > 1 && (
        <div className='mt-4 flex justify-center gap-2'>
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type='button'
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full cursor-pointer transition-all duration-300 ${
                i === index ? 'w-6 bg-gray-900' : 'w-1.5 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default HeroBannerSlider
