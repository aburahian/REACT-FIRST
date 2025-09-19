import React, { Suspense, use, useState } from 'react';
import Country from '../Country/Country';

const Countries = ({countriesPromise}) => {
 const countriesData=use(countriesPromise)
 const countries=countriesData.countries

 const [visitedCountry,setVisitedCountry]=useState([])
    const displayCountry=(country)=>{
        console.log(country);
        const newvisited=[...visitedCountry,country]
        setVisitedCountry(newvisited)
        
    }
    return (<>
            <div className='text-3xl mb-20'>
                <h1 >All country in the world.{countries.length}</h1>
            <p> visited country: {visitedCountry.length}</p>
            <div className='grid grid-cols-8 p-16 gap-6'>
                {
                visitedCountry.map((flags,index)=><img key={index} className='w-30 h-30' src={flags.flags.flags.png}/>
                )
            }

            </div>
            </div>
        <div className='w-11/12 mx-auto grid grid-cols-3 gap-8'>
            {
                countries.map(country=><Country key={country.cca3.cca3} country={country}
                displayCountry={displayCountry}></Country>)
            }
                
            
        </div>
    
    </>
        
    );
};

export default Countries;