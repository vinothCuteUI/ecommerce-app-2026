import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { BadgeCheck, RefreshCcw } from 'lucide-react'

interface FooterLink {
  label: string
  /** In-app route. Links without one are placeholders until the page exists. */
  to?: string
}

const CUSTOMER_POLICIES: FooterLink[] = [
  { label: 'Contact Us' },
  { label: 'FAQ & Resolutions' },
  { label: 'Terms of Use' },
  { label: 'Track Orders', to: '/orders' },
  { label: 'Shipping & Logistics' },
  { label: 'Cancellations & Returns' },
  { label: 'Privacy Policy' },
]

const HELP_SERVICES: FooterLink[] = [
  { label: 'Customer Concierge' },
  { label: 'Atelier Alterations' },
  { label: 'Corporate Gifting' },
  { label: 'Brand Directory' },
  { label: 'Site Map' },
]

const LEGAL_LINKS: FooterLink[] = [
  { label: 'Security Center' },
  { label: 'Payment Partners' },
  { label: 'Accessibility' },
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const FooterAnchor: React.FC<{ link: FooterLink; className?: string }> = ({
  link,
  className = '',
}) => {
  const classes = `text-gray-500 hover:text-gray-900 transition-colors ${className}`
  return link.to ? (
    <Link to={link.to} className={classes}>
      {link.label}
    </Link>
  ) : (
    <a href='#' onClick={(e) => e.preventDefault()} className={classes}>
      {link.label}
    </a>
  )
}

const ColumnTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className='mb-5 text-[15px] font-bold tracking-[0.12em] text-gray-900 uppercase'>
    {children}
  </h3>
)

const LinkColumn: React.FC<{ title: string; links: FooterLink[] }> = ({
  title,
  links,
}) => (
  <div>
    <ColumnTitle>{title}</ColumnTitle>
    <ul className='space-y-3 text-[13px]'>
      {links.map((link) => (
        <li key={link.label}>
          <FooterAnchor link={link} />
        </li>
      ))}
    </ul>
  </div>
)

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'invalid' | 'done'>('idle')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setStatus('invalid')
      return
    }
    // TODO: send to the newsletter API once it exists.
    setStatus('done')
    setEmail('')
  }

  return (
    <div>
      <ColumnTitle>Newsletter</ColumnTitle>
      <p className='text-[13px] leading-relaxed text-gray-500'>
        Receive editorial curations, early access drops, and private sale invitations.
      </p>

      <form onSubmit={handleSubmit} noValidate className='mt-5 flex'>
        <input
          type='email'
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status !== 'idle') setStatus('idle')
          }}
          placeholder='Enter your email address'
          aria-label='Email address'
          aria-invalid={status === 'invalid'}
          className={`min-w-0 flex-1 rounded-l-md border border-r-0 bg-white px-4 py-3 text-[13px] text-gray-800 placeholder:text-gray-500 outline-none focus:border-(--primary-color) ${
            status === 'invalid' ? 'border-red-500' : 'border-gray-400'
          }`}
        />
        <button
          type='submit'
          className='shrink-0 rounded-r-md px-6 text-[13px] font-bold tracking-wider text-(--on-primary) uppercase cursor-pointer hover:opacity-90'
          style={{ backgroundColor: 'var(--primary-color)' }}
        >
          Subscribe
        </button>
      </form>

      <p aria-live='polite' className='mt-2 min-h-4 text-[12px]'>
        {status === 'invalid' && (
          <span className='text-red-600'>Please enter a valid email address.</span>
        )}
        {status === 'done' && (
          <span className='text-teal-700'>Thanks! You're on the list.</span>
        )}
      </p>
    </div>
  )
}

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className='mt-0 border-t border-gray-200 bg-gray-100'>
      <div className='container px-10 pt-16 pb-8'>
        <div className='grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4'>
          <LinkColumn title='Customer Policies' links={CUSTOMER_POLICIES} />
          <LinkColumn title='Help & Services' links={HELP_SERVICES} />

          <div>
            <ColumnTitle>Experience Atelier</ColumnTitle>
            <p className='text-[13px] leading-relaxed text-gray-500'>
              Curated high-velocity fashion, delivered with editorial precision and
              authentic luxury standards.
            </p>
            <div className='mt-5 flex flex-wrap items-center gap-6 text-[13px] font-semibold text-gray-900'>
              <span className='flex items-center gap-2'>
                <BadgeCheck size={20} style={{ color: 'var(--primary-text)' }} />
                100% Original
              </span>
              <span className='flex items-center gap-2'>
                <RefreshCcw size={18} style={{ color: 'var(--primary-text)' }} />
                14 Days Return
              </span>
            </div>
          </div>

          <Newsletter />
        </div>

        <div className='mt-16 flex flex-col gap-4 text-[13px] text-gray-500 md:flex-row md:items-center md:justify-between'>
          <p>© {year} VOGUE &amp; VALOR Marketplace Inc. All rights reserved.</p>
          <ul className='flex flex-wrap gap-x-8 gap-y-2'>
            {LEGAL_LINKS.map((link) => (
              <li key={link.label}>
                <FooterAnchor link={link} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer
