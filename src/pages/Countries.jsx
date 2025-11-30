import React, { useEffect, useState } from 'react'
import CountryCard from '../components/CountryCard'
import {getCountriesData} from '../api/api'
import CountriesUtility from '../components/CountriesUtility'
import { ApiContext } from '../context/apidatacontext'

const Countries = () => {

    const [data, setdata] = useState([])
    const [dummydata, setdummydata] = useState([])
    const [isloaded, setisloaded] = useState(false)
    async function getData() {
        const data = await getCountriesData()
        setdata(data)
        setdummydata(data)
        setisloaded(true)
    }

    useEffect(() => {
        getData()
        return () => {

        }
    }, [])

    if (isloaded === false) {
        return <div className='flex justify-center flex-1 items-center'>
            <div className='w-16 h-16 border-4 border-white rounded-full border-t-transparent animate-spin'>
            </div>
        </div>
    }

    const searchcountries = (query) => {
        if(!query){
            setdummydata(data)
        }
        else{
            const filtered = data.filter((country) => {
                return country.name.common.toLowerCase().includes(query.toLowerCase())
            })
            setdummydata(filtered)
        }
    }

    const filterbyregion = (region) => {
        if(region==="all"){
            setdummydata(data)
        }
        else{
            const filtered = data.filter((elem) => {
                return elem.region.toLowerCase()===region.toLowerCase()
            })
            setdummydata(filtered)
        }
    }


    return (
        <div>

            <ApiContext.Provider value={{data,setdata,dummydata,setdummydata,searchcountries,filterbyregion}}>
                <CountriesUtility data={data} />
            </ApiContext.Provider>


            <div className='flex gap-6 flex-wrap rounded justify-evenly relative'>

                {dummydata.map((elem, idx) => {
                    
                    return <CountryCard name={elem.name.common} capital={elem.capital[0]} population={elem.population} region={elem.region} flag={elem.flags.png} key={elem.name.common} />
                })
                }

            </div>

        </div>
    )
}

export default Countries