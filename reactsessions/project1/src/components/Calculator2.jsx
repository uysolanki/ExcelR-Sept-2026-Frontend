import React from 'react'
import './Calculator.css'
import { useState } from 'react'
import Button from './Button'
import Button1 from './Button1'

const Calculator2 = () => {

    const[counter,setCounter]=useState(0)
    function increment()
    {
        setCounter(counter+1)
    }

     function decrement()
    {
        setCounter(counter-1)
    }

     function incrementBy2()
    {
        setCounter(counter+2)
    }

     function decrementBy2()
    {
        setCounter(counter-2)
    }
    return (
   <>
    
    <Button1 text="Incrementtt By 1" handleClick={increment} mcolor={counter%2==0?"red":"green"}/>
    
  
    <p>{counter}</p>
   </>
  )
}

export default Calculator2