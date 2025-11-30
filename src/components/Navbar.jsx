import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='h-25 flex justify-between p-10 text-white'>
        <div className='text-2xl'>WorldAtlas</div>
        <div className='flex gap-10'>
            <Link to={"/"}>Home</Link>
            <Link to={"/about"}>About</Link>
            <Link to={"/countries"}>Country</Link>
            <Link to={'/contact'} >Contact</Link>
        </div>
    </div>
  )
}

export default Navbar