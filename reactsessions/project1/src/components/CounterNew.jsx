import React from 'react'
import './CounterNew.css'
import { useState } from 'react'

const CounterNew = () => {

    const [product, setProduct] = useState({
        productId: 0,
        productTitle: 'sample title',
        productDescription: 'sample description',
        productPrice: 0.0,
        category: "sample category",
        productImage: ''
    })

    function show() {
        setProduct({
            productId: 1,
            productTitle: 'Backpack',
            productDescription: 'Perfect pack for everyday use',
            productPrice: 109.95,
            category: "men's clothing",
            productImage: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png'
        })
    }

    return (
        <>
            <button onClick={show}>Show Product</button>

            <div class="card" style={{ 'width': '18rem' }}>
                <img src={product.productImage} class="card-img-top" alt="..." />
                <div class="card-body">
                    <h5 class="card-title">{product.productTitle}</h5>
                    <p class="card-text">{product.productDescription}</p>
                    <h5 class="card-title">{product.category}</h5>
                    <h5 class="card-title">{product.productPrice}</h5>
                    <a href="#" class="btn btn-primary">Add To Cart</a>
                </div>
            </div>
        </>
    )
}

export default CounterNew