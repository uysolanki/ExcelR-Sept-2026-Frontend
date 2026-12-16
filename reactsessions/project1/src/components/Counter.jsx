import React from 'react'
import './Counter.css'
import { useState } from 'react';
const Counter = () => {
    
    const [counter,setCounter]=useState(0)

    const [product,setProduct]=useState({
        productId:0,
        productTitle:'sample title',
        productDescription:'sample description',
        productPrice:0.0,
        category: "sample category",
        productImage:''
    })

    function show()
    {
    setProduct({
        productId:1,
        productTitle:'Backpack',
        productDescription:'Perfect pack for everyday use',
        productPrice:109.95,
        category: "men's clothing",
        productImage:'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png'
    })
}
    function increment()
    {
        setCounter(counter+1)
    }

    function decrement()
    {
        setCounter(counter-1)
    }
    return (

    <div>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={show}>Show Product</button>
        <br/>
        <span>{counter}</span>

        <p>Product ID : {product.productId} </p>
        <p>Product Title : {product.productTitle} </p>
        <p>Product Description : {product.productDescription} </p>
        <p>Product Price : {product.productPrice} </p>
        <p>Product Category : {product.category}</p>
        <img src={product.productImage} alt='no image found'></img>
    </div>

  )
}

export default Counter