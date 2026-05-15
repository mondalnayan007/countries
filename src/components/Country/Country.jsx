import { useState } from "react";


const Country = ({country,handleVisitedCountries}) => {
    console.log(country.area)

    const [visit,setVisit] = useState(false)
    
    const handleClick = ()=>{
        
        setVisit(!visit)
        handleVisitedCountries(country)

        
        

        
        
    }
    return (
        <div className="border rounded-xl p-2 ">
            <img className="w-full" src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h1> Name : {country.name.official} </h1>
             <p>Population : {country.population.population}</p>
             <p>Area : {country.area.area}</p>
             <button className={`border p-2 rounded ${visit ? `text-green-400` : `text-red-500` }  cursor-pointer  my-2`} onClick={handleClick} >{visit ? "Visited" : "Not Visited"}</button>

           
           
        </div>
    );
};

export default Country;