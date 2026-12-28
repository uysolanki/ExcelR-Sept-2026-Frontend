import React from 'react'
import './Menubar.css'
import { Link } from 'react-router-dom'
const Menubar = () => {
  return (
    <>
        <ol>
          <Link to="/" ><li>Home</li></Link>
          <Link to="/calci" ><li>Calculator</li></Link>
          <Link to="/counter"><li>Counter</li></Link>
          <Link to="/shop"><li>Shopping</li></Link>
        </ol>
    </>
  )
}

export default Menubar