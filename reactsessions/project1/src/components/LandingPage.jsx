import React, { useContext } from 'react'
import DemoContext from '../contexts/DemoContext'

const LandingPage = () => {

   const sharedObject= useContext(DemoContext)
   const {car,bike}= useContext(DemoContext)
  return (

   <>
   <h1>Welcome {sharedObject.user.username} </h1>
     <h6>I drive {car} </h6>
      <h6>I ride {bike} </h6>
   
   </>
  )
}

export default LandingPage