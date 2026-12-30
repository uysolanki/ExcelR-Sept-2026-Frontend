import React, { useContext, useEffect, useState } from 'react'
import './SingleProduct.css'
import { useParams } from 'react-router-dom'
import ProductContext from '../contexts/ProductContext'
const SingleProduct = () => {

    const {prodid}=useParams()
    const {products}= useContext(ProductContext)


    const[product,setProduct]=useState()
   useEffect(() => {

        const singProd = products.find(
            (prod) => String(prod.id) === prodid
        )

        setProduct(singProd)

    }, [prodid, products])

    if (!product) {
        return <h3>Product Not Found</h3>
    }

   
  return (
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
  )
}

export default SingleProduct