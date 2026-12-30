
import React, { useContext, useEffect, useState } from 'react'
import './ShowProducts.css'
import Filterbar from './Filterbar.jsx'
import Searchbar from './Searchbar.jsx'
import axios from 'axios'
import ProductContext from '../contexts/ProductContext.js'
import { Link } from 'react-router-dom'

const ShowProducts2 = () => {

    const sharedObject= useContext(ProductContext)
    console.log(sharedObject.products)
    const [products, setProducts] = useState(sharedObject.products)
    const [buproducts, setBuproducts] = useState(sharedObject.products)

    const categories=buproducts.map(
        (prod)=> prod.category
    )

    console.log(categories)

    const uniqueCategoreis=new Set(categories)

    console.log(uniqueCategoreis)

    const allCategories=[...uniqueCategoreis,'All']
    console.log(allCategories)

    function filterByCategory(userCategory)
    {
        if(userCategory!=='All')
        {
        const filteredProducts=buproducts.filter(
            (prod)=>prod.category===userCategory
        )
        setProducts(filteredProducts)
    }
    else
    {
        setProducts(buproducts)
    }
    }

    function searchByTitle(event)
    {
        let searchText=event.target.value.toLowerCase();
        console.log(searchText)
        const searchedProductsByTitle=buproducts.filter(
            (prod)=>prod.title.toLowerCase().includes(searchText) || prod.description.toLowerCase().includes(searchText)
        )

        setProducts(searchedProductsByTitle)
    }
    return (
    <>
        <Filterbar menus={allCategories} handleClick={filterByCategory}/>
        <Searchbar handleOnChange={searchByTitle}/>
        <div className="products-page">

            <div className="products-header">
                <h2>Our Products</h2>
                <p>Explore our latest collection</p>
            </div>

            <div className="parent-container">

                {products.map((product) => (

                    <div className="card product-card" key={product.id}>
                       <Link to={`/single/${product.id}`}>     
                        <div className="product-image">
                            <img
                                src={product.image}
                                className="card-img-top"
                                alt={product.title}
                            />
                        </div>
                        </Link>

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
    </>
    )
}

export default ShowProducts2
