import React from 'react'
import './Filterbar.css'
const Filterbar = ({menus}) => {
    //const menus=["File","Edit","Selection","View"]
  return (
   <>
   <ul className='navbar1'>
        {menus.map(
            (item)=><li>{item}</li>
        )}
   </ul>
   </>
  )
}

export default Filterbar