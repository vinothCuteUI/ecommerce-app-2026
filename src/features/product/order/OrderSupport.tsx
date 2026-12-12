import React from 'react'
import {
  Headset,
  MessageSquare,
} from 'lucide-react'
import type { OrderSupportProps, SupportHelpline } from '../../../types/orderTypes'
import { DEFAULT_SUPPORT_ACTIONS } from '../../../store/data/product'
import Button from '../../../components/common/Button'
import DynamicIcon from '../../../components/common/DynamicIcon'

const DEFAULT_ACCENT = 'var(--primary-text)'
// Destructive actions (cancel, return) stay red regardless of the brand colour.
const DANGER_COLOR = '#b3261e'


const DEFAULT_HELPLINE: Required<SupportHelpline> = {
  brandLabel: 'Vogue Atelier Priority Concierge',
  phone: '+1 (800) 842-8820',
  availability: 'Available 24/7 for dedicated client resolution',
}

const OrderSupport: React.FC<OrderSupportProps> = ({
  orderId,
  actions = DEFAULT_SUPPORT_ACTIONS,
  onAction,
  helpline,
  onStartChat,
  accentColor = DEFAULT_ACCENT,
  className = '',
}) => {
  const line = { ...DEFAULT_HELPLINE, ...helpline }

  return (
    <section
      aria-label='Order support'
      className={`rounded-xl border border-gray-200 bg-white p-6 shadow-sm ${className}`}
    >
      <p
        className='text-[10px] font-bold tracking-wider uppercase'
        style={{ color: accentColor }}
      >
        Self-service &amp; concierge desk
      </p>
      <h2 className='text-2xl font-bold text-gray-900 leading-tight mt-2'>
        Have a Query Regarding Order {orderId}?
      </h2>
      <p className='text-sm text-gray-500 mt-2'>
        Select an automated priority resolution flow or connect directly with
        our private client concierge specialists.
      </p>

      {actions.length > 0 && (
        <div className='grid gap-4 sm:grid-cols-2 mt-6'>
          {actions.map((action) => {
            const danger = action.tone === 'danger'
            return (
              <div
                key={action.id}
                className='flex flex-col justify-between gap-4 rounded-lg bg-[#f3f3f3] p-5'
              >
                <div className='flex gap-4'>
                  <span
                    className='w-10 h-10 shrink-0 rounded-md bg-white shadow-sm flex items-center justify-center'
                    style={{ color: accentColor }}
                  >
                    {action.icon && 
                    
                    <DynamicIcon
                      name={action.icon}
                      size={20}
                      strokeWidth={2}
                      style={{ color: 'var(--primary-text)'}}
                    />}
                  </span>
                  <div>
                    <h3 className='text-sm font-semibold text-gray-900'>
                      {action.title}
                    </h3>
                    <p className='text-xs text-gray-500 mt-1 leading-relaxed'>
                      {action.description}
                    </p>
                  </div>
                </div>
                <Button
                  variant='outline'
                  size='sm'
                  className='w-fit'
                  disabled={action.disabled}
                  onClick={() => onAction?.(action.id)}
                  style={{
                    backgroundColor: danger ? '#fde1e1' : '#ffffff',
                    borderColor: 'transparent',
                    color: danger ? DANGER_COLOR : '#111827',
                    fontSize: 11,
                    fontWeight: 700,
                    paddingTop: 10,
                    paddingBottom: 10,
                    boxShadow: danger ? 'none' : '0 1px 2px rgba(0,0,0,0.08)',
                  }}
                >
                  {action.buttonLabel}
                </Button>
              </div>
            )
          })}
        </div>
      )}

      {/* Concierge helpline */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg bg-[#1a1a1a] p-5 mt-6'>
        <div className='flex items-center gap-4'>
          <span
            className='w-12 h-12 shrink-0 rounded-lg flex items-center justify-center text-(--on-primary)'
            style={{ backgroundColor: 'var(--primary-color)' }}
          >
            <Headset size={22} />
          </span>
          <div>
            <p className='text-[10px] font-bold tracking-wider uppercase text-(--primary-color)'>
              {line.brandLabel}
            </p>
            <p className='text-lg font-bold text-white leading-snug'>
              Toll-Free Helpline: {line.phone}
            </p>
            <p className='text-xs text-gray-400'>{line.availability}</p>
          </div>
        </div>
        <Button
          size='md'
          className='shrink-0'
          icon={<MessageSquare size={14} />}
          onClick={onStartChat}
          style={{ backgroundColor: 'var(--primary-color)', fontSize: 11, fontWeight: 700 }}
        >
          Start live support chat
        </Button>
      </div>
    </section>
  )
}

export default OrderSupport
