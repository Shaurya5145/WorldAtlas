import React from 'react'
import { MapPin } from 'lucide-react'
import { Phone } from 'lucide-react'
import { RiPhoneFill } from '@remixicon/react'
import { RiMapPin2Fill } from '@remixicon/react'
import { RiMailAddLine } from '@remixicon/react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <footer>
            <div className='flex text-white p-8 mt-5 justify-between bg-gray-800'>
                <div className='flex gap-4'>
                    <div><RiMapPin2Fill color='rgb(58, 78, 213)' size={30} /></div>
                    <div className='flex flex-col gap-1'>
                        <h2>Find Us</h2>
                        <p>Meerut, Uttar Pradesh</p>
                    </div>
                </div>
                <div className='flex gap-4'>
                    <div>
                        <RiPhoneFill color='rgb(58, 78, 213)' size={30} />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <h2>Call Us</h2>
                        <p>8126855153</p>
                    </div>
                </div>
                <div className='flex gap-4'>
                    <div><RiMailAddLine color='rgb(58, 78, 213)' size={30} /></div>
                    <div className='flex flex-col gap-1'>
                        <h2>Mail Us</h2>
                        <p>gshaurya948@gmail.com</p>
                    </div>
                </div>
            </div>
            <div className='h-20 flex justify-between items-center p-10 text-white bg-gray-700'>
                <div className='flex gap-2'>
                    <p>Copyright © 2025, All Right Reserved</p>
                    <a href="" className='text-blue-400'>Shaurya Gupta</a>
                </div>
                <div className='flex gap-10'>
                    <Link>Home</Link>
                    <Link>About</Link>
                    <Link>Country</Link>
                    <Link>Contact</Link>
                </div>
            </div>
        </footer>
    )
}

export default Footer