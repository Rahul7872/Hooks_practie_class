
import React,{useState} from "react";


export default function CountryCapital(){
    const [selectedCountry,setSelectedCountry]=useState("");
    const countries=
    [
        {label:"India",capital:"Delhi"},
        {label:"UK",capital:"London"},
        {label:"USA",capital:"washington D.C"},
        {label:"Bangladesh",capital:"Dhaka"},
    ];

    const onChangeFun=(e)=>{
        setSelectedCountry(e.target.value);
    };

    console.log(selectedCountry,"selectedCountry");
    
    return(
        <>
        <select value={selectedCountry} onChange={onChangeFun}>
        {countries.map((country)=>(
            <option value={country.capital

            }> {country.label}</option>
        ))}
            </select>
        <div
        style={{
            
            width:"100px",
            height:"100px",
            marginTop:"20px",
            display:"flex",
            justifyContent:"center",
            alignItems:"center",
           
            

        }}

        >

            <h3>capital: </h3>
            <h3>{selectedCountry}</h3>
          
        </div>

        </>
    );

}

