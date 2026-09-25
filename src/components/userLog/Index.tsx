import { Heart, ShoppingCart, UserRound } from 'lucide-react'
import React from 'react'

const UserLog = () => {
    return (
        <div className='w-60 flex justify-end relative gap-4 *:text-xs *:text-center [&>div]:cursor-pointer [&>div>svg]:m-auto'>
            <div className=''>
                <UserRound size={16} color='#777' />
                <span>Profile</span>
            </div>
            <div>
                <Heart size={16}  color='#777' />
                <span>Wishlist</span>
            </div>
            <div>
                <ShoppingCart size={16} color='#777' />
                <span>Cart</span>
            </div>
        </div>
    )
}

export default UserLog
