import React from 'react'
import HeroLeftContent from './HeroLeftContent'
import HeroRightContent from './HeroRightContent'

const Hero = () => {
  return (
    <div className='w-full flex text-white bg-black justify-between flex-1 p-10 mt-8'>
        <HeroLeftContent/>
        <HeroRightContent/>
    </div>
  )
}

export default Hero