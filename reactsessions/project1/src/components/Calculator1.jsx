import React from 'react'
import './Calculator.css'
import { useState } from 'react'
import Button from './Button'
import Button1 from './Button1'

const Calculator1 = () => {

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
    
    <Button1 text="Incrementtt By 1" handleClick={increment} mcolor="red"/>
    <Button1 text="Decrementtt By 1" handleClick={decrement} mcolor="blue"/>
    <Button1 text="Incrementtt By 2" handleClick={incrementBy2} mcolor="green"/>
    <Button1 text="Decrementtt By 2" handleClick={decrementBy2} mcolor="yellow"/>
    
  
    <p>{counter}</p>
   </>
  )
}

export default Calculator1