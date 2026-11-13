import React from 'react'
import SearchBox from '../../components/searchbar/Index'
import OrderList from '../../features/product/order/OrdersList'

const Orders = () => {
  return (
    <>
      <div className='max-w-7xl mx-auto px-4 py-6'>
        <div className='flex'>
          <div></div>

        </div>
        <div className='flex justify-between'>
          <h2 className='text-lg font-semibold text-gray-900'>My Orders</h2>
          <div className=''>
            <SearchBox placeholder='Search order...' />
          </div>
        </div>
      </div>

      <div className=''>
        <OrderList />
      </div>
    </>
    
  )
}

export default Orders
