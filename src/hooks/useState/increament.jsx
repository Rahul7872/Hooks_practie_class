import React,{useState} from 'react'


export default function Increment(){
    const [count,setCount]=useState(0)
    console.log(count)

    const increment=()=>{
        setCount(count+1)
        if(count===10){
                    alert("count reached to 10")
                }
    }

    const decrement=()=>{
        if (count>0)
            {
                setCount(count-1)

                

        }
    }

    return(
        <>
            <h2>{count}</h2>
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
        
        
        </>
    )
    
}