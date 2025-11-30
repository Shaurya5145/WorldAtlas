import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getSpecificCountryData } from '../api/api'

const CountryDetailsCard = () => {

    const country = useParams()
    const [loaded, setloaded] = useState(false)
    const [data, setdata] = useState([])


    useEffect(() => {
        async function getCountryData() {
            const country_data = await getSpecificCountryData(country.CountryName)
            setdata(country_data)
            setloaded(true)
        }
        getCountryData()
    }, [])

    if (loaded === false) {
        return <div className='flex justify-center flex-1 items-center'>
            <div className='w-16 h-16 border-4 border-white rounded-full border-t-transparent animate-spin'>
            </div>
        </div>
    }

    return (
        <div>
            <div className='flex h-150  text-white gap-20  w-full border-t rounded-4xl p-10 text-lg justify-center items-center' style={{ background: "linear-gradient(71deg, #080509, #1a171c, #080509)" }}>

                <div className='h-70 w-80 relative'>
                    {!loaded &&
                        <div className='absolute  inset-0 animate-pulse bg-gray-500 '></div>
                    }
                    <img loading='lazy' src={data[0].flags.png} className='object-cover h-full w-full' alt="" onLoad={() => {
                        setloaded(true)
                    }} />
                </div>

                <div className='flex flex-col gap-10'>
                    <h2 className='text-3xl'>{data[0].name.common}</h2>

                    <p>
                        <span className='text-gray-400'>
                            Native Names:  </span>
                            

                        {(Object.values(data[0].name.nativeName)[0].common)}
                    </p>

                    <p>
                        <span className='text-gray-400'>Capital: </span>
                        {data[0].capital[0]}
                    </p>
                    <p>
                        <span className='text-gray-400'>Population: </span>
                        {data[0].population}
                    </p>
                    <p>
                        <span className='text-gray-400'>
                            Region:  </span>
                        {data[0].region}
                    </p>

                    <p>
                        <span className='text-gray-400'>
                            Sub Region:  </span>
                        {data[0].subregion}
                    </p>

                    <p>
                        <span className='text-gray-400'>
                            Top Level Domain:  </span>
                        {data[0].tld[0]}
                    </p>

                    <p>
                        <span className='text-gray-400'>
                            Currencies:  </span>
                        {Object.values(data[0].currencies).map((elem) => {
                            return elem.name
                        }).join(", ")}
                    </p>

                    <p>
                        <span className='text-gray-400'>
                            Languages:  </span>
                        {Object.values(data[0].languages).map((elem) => {
                            return elem
                        }).join(", ")}
                    </p>


                </div>


            </div>
        </div>
    )
}

export default CountryDetailsCard