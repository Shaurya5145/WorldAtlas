import axios from 'axios'

export async function getCountriesData(){
    const reponse = await axios.get("https://restcountries.com/v3.1/all?fields=name,capital,population,region,flags")
    const data = reponse.data
    return data
}

export async function getSpecificCountryData(country){
    const response = await axios.get(`https://restcountries.com/v3.1/name/${country}?fields=name,population,subregion,capital,tld,region,currencies,languages,flags`)
    const data = response.data
    return data
}

export default getCountriesData()
