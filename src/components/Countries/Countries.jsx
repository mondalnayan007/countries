import { use, useState } from "react";
import Country from "../Country/Country";





const Countries = ({ countriesPromise }) => {

    const [visitedCountries,setVisitedCountries] = useState([])

    const handleVisitedCountries = (country)=>{
        const newVisitedCountries = [...visitedCountries,country]
        setVisitedCountries(newVisitedCountries);
    }

    const countriesData = use(countriesPromise)
    const countries = countriesData.countries

    return (
        <div>
            <h1>Number of countries : {countries.length}</h1>
            <p>Total Visited Countries : {visitedCountries.length}</p>
            <div className="grid grid-cols-3 gap-3">
                {
                    countries.map(country => <Country 
                        key={country.cca3.cca3} 
                        country={country}
                        handleVisitedCountries={handleVisitedCountries}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;