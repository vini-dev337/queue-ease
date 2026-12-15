import React from 'react'

const Buttons = ({text , handleSearch}) => {
  return (
    <button className='h-12 w-full rounded-lg bg-blue-600  text-base font-semibold text-white hover:bg-blue-700'
     onClick={handleSearch}>
        {text}
    </button>
  )
}

export default Buttons