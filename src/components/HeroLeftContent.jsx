import React from 'react'
import {MoveRight} from 'lucide-react'

const HeroLeftContent = () => {
  return (
    <div className='w-1/2 flex flex-col justify-center h-full gap-10'>
            <h1 className='text-5xl'>Explore The World , One Country At a Time.</h1>
            <p>Discover the history, culture, and beauty of every nation. Sort, search, and filter through countries to find the details you need.</p>
            <div className='flex w-fit px-3 py-3 gap-5 border-2 border-white rounded-full'>
                <button className='text-start'>Start Explporing</button>
                <MoveRight/>
            </div>
    </div>
  )
}

export default HeroLeftContent