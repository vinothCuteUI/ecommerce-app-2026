import { Search } from 'lucide-react'
import React from 'react'

type SearchBoxProps = {
  placeholder: string;
}

const SearchBox:React.FC<SearchBoxProps> = ({placeholder = 'Search'}) => {
  return (
    <div className='relative flex items-center bg-gray-100 rounded-sm'>
        <button className='p-2'>
            <Search size={16}  />
        </button>
      <input placeholder={`${placeholder}`} className='block p-2 pl-0 w-full h-8 text-xs focus:outline-0 ' />
    </div>
  )
}

export default SearchBox
