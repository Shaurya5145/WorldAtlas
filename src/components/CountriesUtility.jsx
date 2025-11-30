import React, { useEffect, useState } from 'react'
import { ApiContext } from '../context/apidatacontext'
import { useContext } from 'react'

const CountriesUtility = (props) => {

  const { data, setdata,dummydata, setdummydata , searchcountries, filterbyregion } = useContext(ApiContext)

  const [search, setsearch] = useState("")


  function ArrangeAscending() {
    const sorted = [...dummydata].sort((a, b) => {
      return a.name.common.localeCompare(b.name.common)
    })
    setdummydata(sorted)

  }
  function ArrangeDescending() {
    const sorted = [...dummydata].sort((a, b) => {
      return b.name.common.localeCompare(a.name.common)
    })
    setdummydata(sorted)
  }

  return (
    <div>
      <div className='flex justify-between m-10 text-white' >
        <input type="text" className='border-2 border-white w-50 text-center' placeholder='Search Country' value={search} onChange={(e) => {
          setsearch(e.target.value)
          searchcountries(e.target.value)
        }} />
        <button className='bg-gray-600 w-20 h-10 hover:cursor-pointer rounded active:scale-95' onClick={ArrangeAscending}>Asc</button>
        <button className='bg-gray-600 w-20 h-10 rounded hover:cursor-pointer active:scale-95' onClick={ArrangeDescending}>Desc</button>
        <select name="region" id="" className='text-white bg-black border-2 border-white' defaultValue={"all"} onChange={(e) => {
          filterbyregion(e.target.value)
        }}>
          <option value="all">All</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>
    </div>
  )
}

export default CountriesUtility