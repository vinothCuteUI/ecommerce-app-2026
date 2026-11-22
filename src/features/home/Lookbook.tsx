import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { LookbookLook } from '../../store/data/homeSections'

export interface LookbookProps {
  eyebrow: string
  /** Headline lines, e.g. ['Real People.', 'Real Style.'] */
  title: string[]
  text: string
  ctaLabel: string
  href: string
  looks: LookbookLook[]
  quote?: string
  quoteBy?: string
}

const Lookbook: React.FC<LookbookProps> = ({
  eyebrow,
  title,
  text,
  ctaLabel,
  href,
  looks,
  quote,
  quoteBy,
}) => (
  <section className='grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,3fr)_minmax(0,1fr)] lg:items-stretch'>
    {/* Intro */}
    <div className='flex flex-col justify-center'>
      <p className='text-eyebrow text-gray-900'>
        {eyebrow}
      </p>
      <h2 className='mt-2 text-section-title text-gray-950'>
        {title.map((line) => (
          <span key={line} className='block'>
            {line}
          </span>
        ))}
      </h2>
      <p className='mt-4 max-w-xs text-[14px] leading-relaxed text-gray-600'>{text}</p>
      <div className='mt-6'>
        <Link
          to={href}
          className='group inline-flex items-center gap-2 rounded-md bg-gray-950 px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-gray-800'
        >
          {ctaLabel}
          <ArrowRight size={16} className='transition-transform group-hover:translate-x-0.5' />
        </Link>
      </div>
    </div>

    {/* Photos */}
    <ul className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
      {looks.map((look) => (
        <li key={look.id} className='group overflow-hidden rounded-lg'>
          <img
            src={look.imageUrl}
            alt={look.imageAlt}
            loading='lazy'
            className='aspect-[3/4] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
          />
        </li>
      ))}
    </ul>

    {/* Quote */}
    {quote && (
      <figure className='flex flex-col justify-center rounded-xl bg-[#f3e6da] p-8'>
        <span aria-hidden='true' className='font-editorial text-6xl leading-none text-[#b3735a]'>
          &ldquo;
        </span>
        <blockquote className='font-editorial text-2xl leading-snug text-gray-900'>
          &ldquo;{quote}&rdquo;
        </blockquote>
        {quoteBy && (
          <figcaption className='mt-5 font-editorial text-xl text-gray-800'>
            &mdash; {quoteBy}
          </figcaption>
        )}
      </figure>
    )}
  </section>
)

export default Lookbook
