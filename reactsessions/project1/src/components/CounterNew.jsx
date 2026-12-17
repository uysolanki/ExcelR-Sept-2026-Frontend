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

            <div className="card" style={{ 'width': '18rem' }}>
                <img src={product.productImage} class="card-img-top" alt="..." />
                <div className="card-body">
                    <h5 className="card-title">{product.productTitle}</h5>
                    <p className="card-text">{product.productDescription}</p>
                    <h5 className="card-title">{product.category}</h5>
                    <h5 className="card-title">{product.productPrice}</h5>
                    <a href="#" className="btn btn-primary">Add To Cart</a>
                </div>
            </div>
        </>
    )
}

export default CounterNew