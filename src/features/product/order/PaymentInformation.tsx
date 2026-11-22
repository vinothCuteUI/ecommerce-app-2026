import React from 'react'
import { CircleCheck, Clock, Lock, RotateCcw, XCircle } from 'lucide-react'
import type { PaymentInfo, PaymentStatus } from '../../../types/orderTypes'

interface PaymentInformationProps {
  payment: PaymentInfo
  className?: string
}

const STATUS_META: Record<
  PaymentStatus,
  { label: string; color: string; Icon: React.ElementType }
> = {
  paid: { label: 'Paid', color: 'var(--teal-color)', Icon: CircleCheck },
  pending: { label: 'Pending', color: '#d97706', Icon: Clock },
  failed: { label: 'Failed', color: '#dc2626', Icon: XCircle },
  refunded: { label: 'Refunded', color: '#6b7280', Icon: RotateCcw },
}

const PaymentInformation: React.FC<PaymentInformationProps> = ({
  payment,
  className = '',
}) => {
  const { label, color, Icon } = STATUS_META[payment.status]

  return (
    <section
      className={`rounded-xl border border-gray-200 bg-white p-5 shadow-sm ${className}`}
    >
      <div className='flex items-center justify-between border-b border-gray-100 pb-3'>
        <h4 className='text-[11px] font-bold tracking-wider text-gray-500 uppercase'>
          Payment Information
        </h4>
        <span
          className='inline-flex items-center gap-1 text-[11px] font-bold tracking-wider uppercase'
          style={{ color }}
        >
          <Icon size={14} aria-hidden />
          {label}
        </span>
      </div>

      <div className='mt-4 flex items-center gap-4'>
        <span className='rounded-md bg-gray-100 px-3 py-3 text-xs font-bold tracking-wide text-gray-700 uppercase'>
          {payment.badge}
        </span>
        <div>
          <p className='text-base font-semibold text-gray-900'>{payment.title}</p>
          {payment.subtitle && (
            <p className='text-sm text-gray-500'>{payment.subtitle}</p>
          )}
        </div>
      </div>

      {(payment.transactionId || payment.verifiedBy) && (
        <div className='mt-4 rounded-md bg-gray-100 px-4 py-3'>
          {payment.transactionId && (
            <>
              <p className='text-[10px] font-bold tracking-wider text-gray-500 uppercase'>
                Transaction reference
              </p>
              <p className='mt-1 font-mono text-xs font-bold text-gray-900'>
                #{payment.transactionId}
              </p>
            </>
          )}
          {payment.verifiedBy && (
            <p
              className='mt-2 inline-flex items-center gap-2 text-xs font-medium'
              style={{ color: 'var(--teal-color)' }}
            >
              <Lock size={12} aria-hidden />
              Verified &amp; Escrow Secured via {payment.verifiedBy}
            </p>
          )}
        </div>
      )}
    </section>
  )
}

export default PaymentInformation
