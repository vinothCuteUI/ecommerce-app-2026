import { Check } from 'lucide-react'



const OrderTracking = () => {
  return (
    <ol className="flex gap-3">
        
        <li className={`w-[33.33%] grow relative flex flex-col items-center`}>
            <span className="absolute left-[50%] top-3.5 w-full h-0.5" style={{ backgroundColor: 'var(--primary-color)' }}></span>
            <span
                className='relative z-10 w-7 h-7 shrink-0 rounded-full flex items-center justify-center border-2'
                style={{
                backgroundColor:'var(--primary-color)',
                borderColor: 'var(--primary-color)',
                }}
                >
                <Check size={12} strokeWidth={3} className='text-(--on-primary)' />
            </span>
            
            <div className='text-[10px] pt-0.5 text-center mt-2'>
            
                <span className='uppercase'>Order placed</span>
                <p className=' text-gray-500'>24 Oct 2026</p>
            </div>
        </li>
        <li className={`w-[33.33%] grow relative flex flex-col items-center`}>
            <span className="absolute left-[50%] top-3.5 w-full h-0.5" style={{ backgroundColor: 'var(--primary-color)' }}></span>
            <span
                className='relative z-10 w-7 h-7 shrink-0 rounded-full flex items-center justify-center border-2'
                style={{
                backgroundColor:'var(--primary-color)',
                borderColor: 'var(--primary-color)',
                }}
                >
                <Check size={12} strokeWidth={3} className='text-(--on-primary)' />
            </span>
            <div className='text-[10px] pt-0.5 text-center mt-2'>
                <span className='uppercase'>Shipped</span>
                <p className=' text-gray-500'>24 Oct 2026</p>
            </div>
            
        </li>
        <li className={`w-[33.33%] grow relative flex flex-col items-center`}>
            <span className="absolute left-[50%] top-3.5 w-full h-0.5" style={{ backgroundColor: '#d1d5db' }}></span>
            <span
                className='relative z-10 w-7 h-7 shrink-0 rounded-full flex items-center justify-center border-2'
                style={{
                backgroundColor:'var(--primary-color)',
                borderColor: 'var(--primary-color)',
                }}
                >
                <Check size={12} strokeWidth={3} className='text-(--on-primary)' />
            </span>
           <div className='text-[10px] pt-0.5 text-center mt-2'>
               
                 <span className='uppercase'> In transit</span>
                <p className='text-[10px] text-gray-500'>24 Oct 2026</p>
            </div>
        </li>
        <li className={`w-[33.33%] grow relative flex flex-col items-center`}>
            
            <span
                className='relative z-10 w-7 h-7 shrink-0 rounded-full flex items-center justify-center border-2'
                style={{
                backgroundColor:'#ffffff',
                borderColor: '#d1d5db',
                }}
                >
                <i className="w-2 h-2 rounded-full" style={{ backgroundColor: '#d1d5db' }}></i>
            </span>
             <div className='text-[10px] pt-0.5 text-center mt-2 '>
                <span className='uppercase text-gray-600'>Out for delivery</span>
                <p className='text-gray-400 '>Est. 28 Oct 2026 8PM</p>
            </div>
            
        </li>
    </ol>
  )
}

export default OrderTracking
