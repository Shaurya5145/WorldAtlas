import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const CountryCard = (props) => {

    const [loaded, setloaded] = useState(false)

    return (
        <div>
            <div className='flex text-white gap-4 flex-col h-110 w-90 border-t rounded-4xl p-10 text-lg justify-center ' style={{ background: "linear-gradient(71deg, #080509, #1a171c, #080509)" }}>

                <div className='h-50 w-60 relative'>
                    {!loaded &&
                        <div className='absolute  inset-0 animate-pulse bg-gray-500 '></div>
                    }
                    <img loading='lazy' src={props.flag} className='object-cover h-full w-full' alt=""  onLoad={() => {
                        setloaded(true)
                    }} />
                </div>

                <h2 className='text-3xl'>{props.name}</h2>
                <p>
                    <span className='text-gray-400'>Capital: </span>
                    {props.capital}
                </p>
                <p>
                    <span className='text-gray-400'>Population: </span>
                    {props.population}
                </p>
                <p>
                    <span className='text-gray-400'>
                        Region:  </span>
                    {props.region}
                </p>
                <Link className='text-start w-fit border-2 border-gray-500 rounded-2xl p-2 bg-gray-800' to={`/countries/${props.name}`}>Show Details</Link>

            </div>
        </div>
    )
}

export default CountryCard