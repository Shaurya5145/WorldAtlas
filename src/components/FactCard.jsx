import React from 'react'

const FactCard = (props) => {
    return (
        <div className='flex gap-4 flex-col w-90 border-t rounded-4xl pl-5 py-7 text-lg justify-between'
        style={{background:"linear-gradient(71deg, #080509, #1a171c, #080509)"}}>
            <h2 className='text-3xl'>{props.countryName}</h2>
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
                    Interesting Fact: </span>
                {props.interestingFact}
            </p>

        </div>
    )
}

export default FactCard