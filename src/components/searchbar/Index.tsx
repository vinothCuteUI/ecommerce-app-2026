import { Search } from 'lucide-react'
import React from 'react'

const SearchBox = () => {
  return (
    <div className='relative flex items-center bg-gray-100 rounded-sm'>
        <button className='p-2'>
            <Search size={16}  />
        </button>
      <input placeholder='Search for products' className='block p-2 pl-0 w-full h-8 text-xs focus:outline-0 ' />
    </div>
  )
}

export default SearchBox
