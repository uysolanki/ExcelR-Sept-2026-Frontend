
import React, { useState } from 'react'
import prod from '../data/products.js'
import './ShowProducts.css'

const ShowProducts = () => {

    const [products, setProducts] = useState(prod)

    return (
        <div className="products-page">

            <div className="products-header">
                <h2>Our Products</h2>
                <p>Explore our latest collection</p>
            </div>

            <div className="parent-container">

                {products.map((product) => (

                    <div className="card product-card" key={product.id}>

                        <div className="product-image">
                            <img
                                src={product.image}
                                className="card-img-top"
                                alt={product.title}
                            />
                        </div>

                        <div className="card-body">

                            <span className="product-category">
                                {product.category}
                            </span>

                            <h5 className="card-title">
                                {product.title}
                            </h5>

                            <p className="card-text">
                                {product.description}
                            </p>

                            <div className="product-footer">

                                <h4 className="product-price">
                                    ${product.price}
                                </h4>

                                <button className="btn btn-dark add-cart-btn">
                                    <i className="bi bi-cart-plus"></i>
                                    Add To Cart
                                </button>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    )
}

export default ShowProducts
