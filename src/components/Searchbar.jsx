import React from 'react'
import SearchIcon from '@mui/icons-material/Search';

const Searchbar = ({ value, onChange }) => {
  return (
    <div className='flex items-center justify-center px-2 pt-4'>
        <div className='h-14 w-[87%] flex items-center border-3 border-orange-400 rounded-4xl px-5 py-2 gap-2.5'>
            <SearchIcon className='text-black scale-125'/>
            <input type="text"
            placeholder='Search music'
            value={value}
            onChange={onChange}
            className='text-black text-lg outline-none w-full'
            />
        </div>
      
    </div>
  )
}

export default Searchbar