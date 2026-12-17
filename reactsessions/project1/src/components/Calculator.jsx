import React from 'react'
import './Calculator.css'
import { useState } from 'react'
const Calculator = () => {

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
    <button onClick={increment}>Increment By 1</button>
    <button onClick={decrement}>Decrement By 1</button>
    <button onClick={incrementBy2}>Increment By 2</button>
    <button onClick={decrementBy2}>Decrement By 2</button>
    <p>{counter}</p>
   </>
  )
}

export default Calculator