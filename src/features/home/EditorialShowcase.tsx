import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { pexelsImage } from '../../store/data/productImages'

/**
 * Bento-style editorial block for the home page:
 *   row 1: wide photo | dark story card
 *   row 2: light CTA card | wide photo
 */

interface ShowcaseCopy {
  title: string
  text: string
  ctaLabel: string
  to: string
}

export interface EditorialShowcaseProps {
  heading?: string
  intro?: string
  heroImage?: string
  heroImageAlt?: string
  story?: ShowcaseCopy
  /** Background photo for the dark story card (top right) */
  storyImage?: string
  storyImageAlt?: string
  collection?: ShowcaseCopy
  /** Background photo for the light collection card (bottom left) */
  collectionImage?: string
  collectionImageAlt?: string
  productImage?: string
  productImageAlt?: string
}

/** Text card with an optional photo behind it, faded so the copy stays readable. */
const CopyCard: React.FC<{
  copy: ShowcaseCopy
  tone: 'light' | 'dark'
  image?: string
  imageAlt?: string
}> = ({ copy, tone, image, imageAlt = '' }) => (
  <div
    className={`group relative flex min-h-80 flex-col justify-end overflow-hidden rounded-2xl p-6 md:min-h-90 md:p-8 ${
      tone === 'dark' ? 'bg-gray-950' : 'bg-gray-200'
    }`}
  >
    {image && (
      <>
        <img
          src={image}
          alt={imageAlt}
          loading='lazy'
          className='absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105'
        />
        <div
          className={`absolute inset-0 bg-linear-to-t ${
            tone === 'dark'
              ? 'from-gray-950 via-gray-950/75 to-gray-950/10'
              : 'from-gray-100 via-gray-100/85 to-transparent'
          }`}
        />
      </>
    )}
    <div className='relative'>
      <CardCopy copy={copy} tone={tone} />
    </div>
  </div>
)

const PillButton: React.FC<{ to: string; label: string; tone: 'light' | 'dark' }> = ({
  to,
  label,
  tone,
}) => (
  <Link
    to={to}
    className={`group inline-flex items-center gap-5 rounded-full py-1.5 pr-1.5 pl-6 text-[13px] font-semibold transition-opacity hover:opacity-90 ${
      tone === 'light' ? 'bg-white text-gray-900' : 'bg-gray-900 text-white'
    }`}
  >
    {label}
    <span
      className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform group-hover:translate-x-0.5 ${
        tone === 'light' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
      }`}
    >
      <ArrowRight size={16} />
    </span>
  </Link>
)

const CardCopy: React.FC<{ copy: ShowcaseCopy; tone: 'light' | 'dark' }> = ({ copy, tone }) => (
  <div>
    <h3
      className={`font-editorial text-2xl md:text-[28px] leading-tight ${
        tone === 'dark' ? 'text-white' : 'text-gray-900'
      }`}
    >
      {copy.title}
    </h3>
    <p
      className={`mt-2 max-w-sm text-[13px] leading-relaxed ${
        tone === 'dark' ? 'text-gray-300' : 'text-gray-600'
      }`}
    >
      {copy.text}
    </p>
    <div className='mt-5'>
      {/* Dark card gets a light pill and vice versa */}
      <PillButton to={copy.to} label={copy.ctaLabel} tone={tone === 'dark' ? 'light' : 'dark'} />
    </div>
  </div>
)

const EditorialShowcase: React.FC<EditorialShowcaseProps> = ({
  heading = 'Street style, curated for you',
  intro = 'Fresh drops, signature essentials, and editor-picked looks from the brands you love. Discover pieces that move with you, from the city to the weekend.',
  heroImage = pexelsImage(9088560, 1100, 700),
  heroImageAlt = 'Smiling man in an orange hoodie and sunglasses on a city street',
  story = {
    title: 'Built by the streets, made for you',
    text: 'From the streets to your style, our journey is all about self-expression and rebellion. Join the movement.',
    ctaLabel: 'Read our story',
    to: '/products',
  },
  storyImage = pexelsImage(3042622, 600, 720),
  storyImageAlt = 'Man in a black tee and cap standing on a sunny street corner',
  collection = {
    title: 'Elevate your street game',
    text: 'From bold graphics to everyday essentials, explore our latest drops and signature pieces designed for the culture.',
    ctaLabel: 'Shop collections',
    to: '/product-list',
  },
  collectionImage = pexelsImage(16637480, 600, 720),
  collectionImageAlt = 'Man in a plaid overshirt and track pants against a beige wall',
  productImage = pexelsImage(3839432, 1100, 700),
  productImageAlt = "Moody men's clothing store with shirts and folded knits on shelves",
}) => {
  return (
    <section className='w-full'>
      <header className='max-w-2xl'>
        <h2 className='text-section-title text-gray-950'>
          {heading}
        </h2>
        <p className='mt-4 text-[14px] leading-relaxed text-gray-500'>{intro}</p>
      </header>

      <div className='mt-8 grid grid-cols-1 gap-4 md:grid-cols-3'>
        {/* Row 1 */}
        <div className='overflow-hidden rounded-2xl md:col-span-2'>
          <img
            src={heroImage}
            alt={heroImageAlt}
            loading='lazy'
            className='h-72 w-full object-cover md:h-full md:min-h-90'
          />
        </div>
        <CopyCard copy={story} tone='dark' image={storyImage} imageAlt={storyImageAlt} />

        {/* Row 2 */}
        <CopyCard
          copy={collection}
          tone='light'
          image={collectionImage}
          imageAlt={collectionImageAlt}
        />
        <div className='overflow-hidden rounded-2xl md:col-span-2'>
          <img
            src={productImage}
            alt={productImageAlt}
            loading='lazy'
            className='h-72 w-full object-cover md:h-full md:min-h-90'
          />
        </div>
      </div>
    </section>
  )
}

export default EditorialShowcase
