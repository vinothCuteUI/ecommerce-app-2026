import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart } from 'lucide-react'

export interface SaleBannerProps {
  eyebrow: string
  titleLead: string
  titleHighlight: string
  subtitle: string
  ctaLabel: string
  href: string
  /** Handwritten words on the right, one per line */
  tagline?: string[]
  imageUrl: string
  imageAlt: string
}

const SaleBanner: React.FC<SaleBannerProps> = ({
  eyebrow,
  titleLead,
  titleHighlight,
  subtitle,
  ctaLabel,
  href,
  tagline,
  imageUrl,
  imageAlt,
}) => (
  <section className='relative isolate overflow-hidden bg-[#1f1915]'>
    <img
      src={imageUrl}
      alt={imageAlt}
      loading='lazy'
      className='absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center] sm:left-auto sm:w-[75%]'
    />
    {/* Espresso fade from the left, plus a softer one on the right behind the tagline */}
    <div className='absolute inset-0 -z-10 bg-linear-to-r from-[#1f1915] from-30% via-[#1f1915]/70 via-50% to-[#1f1915]/10' />
    <div className='absolute inset-y-0 right-0 -z-10 hidden w-1/4 bg-linear-to-l from-[#1f1915]/80 to-transparent md:block' />

    <div className='container flex min-h-64 items-center justify-between gap-6 px-10 py-12 md:min-h-72'>
      <div className='max-w-xl'>
        <p className='text-eyebrow text-white/80'>
          {eyebrow}
        </p>
        <h2 className='mt-3 font-editorial text-4xl leading-tight text-white md:text-6xl'>
          {titleLead} <span className='text-(--primary-color)'>{titleHighlight}</span>
        </h2>
        <p className='mt-2 text-[14px] text-white/85 md:text-[16px]'>{subtitle}</p>
        <Link
          to={href}
          className='group mt-6 inline-flex items-center gap-2 rounded-md bg-[#f6ebe0] px-6 py-3 text-[14px] font-semibold text-gray-900 transition-colors hover:bg-white'
        >
          {ctaLabel}
          <ArrowRight size={16} className='transition-transform group-hover:translate-x-0.5' />
        </Link>
      </div>

      {tagline && tagline.length > 0 && (
        <p
          aria-hidden='true'
          className='hidden -rotate-6 font-script text-4xl leading-[1.05] text-white/95 lg:block'
        >
          {tagline.map((word, i) => (
            <span key={word} className='block' style={{ paddingLeft: `${i * 0.6}rem` }}>
              {word}
              {i === tagline.length - 1 && (
                <Heart size={22} className='ml-2 inline-block -translate-y-1' strokeWidth={1.75} />
              )}
            </span>
          ))}
        </p>
      )}
    </div>
  </section>
)

export default SaleBanner
