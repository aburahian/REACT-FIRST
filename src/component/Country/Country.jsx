import { useState } from "react";



const Country = ({country,displayCountry}) => {
    const [visited,setVisited]=useState(false)
   const handleVisitedButton=()=>{
            setVisited(!visited)
            displayCountry(country)
   }
    
    return (
        <div className={`grid justify-between border-2 border-amber-300 p-3.5  ${visited &&'bg-amber-700'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt}  />
            <h1>Country Name : {country.name.common}</h1>
            <h1>Population : {country.population.population} {country.population.population>10000000?"onk loc":"kom loc"}</h1>
            <button onClick={handleVisitedButton}>{visited?"visited":"not visited"}</button>
        </div>
    );
};

export default Country;