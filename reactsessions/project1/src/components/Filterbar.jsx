import React from 'react'
import './Filterbar.css'
const Filterbar = ({menus,handleClick}) => {
    //const menus=["File","Edit","Selection","View"]
  return (
   <>
   <ul className='navbar1'>
        {menus.map(
            (item,index)=><li onClick={()=>handleClick(item)} key={index}>{item}</li>
        )}
   </ul>
   </>
  )
}

export default Filterbar