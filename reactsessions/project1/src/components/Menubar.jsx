import React, { useContext } from 'react'
import './Menubar.css'
import { Link } from 'react-router-dom'
import ProductContext from '../contexts/ProductContext'
const Menubar = () => {

  const {products}= useContext(ProductContext)

  products.map(
    (p)=>console.log(`I like ${p.title}`)
  )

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