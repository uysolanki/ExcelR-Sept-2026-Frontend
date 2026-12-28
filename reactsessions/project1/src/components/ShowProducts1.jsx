
import React, { useEffect, useState } from 'react'
import './ShowProducts.css'
import Filterbar from './Filterbar.jsx'
import Searchbar from './Searchbar.jsx'
import axios from 'axios'

const ShowProducts1 = () => {

    const [products, setProducts] = useState([])
    const [buproducts, setBuproducts] = useState([])

    useEffect(
        ()=>{
            loadData()
        },[]                  //no dependency att
    )                         //empty array - when the component is loaded
                              //filled array

    async function loadData()
    {
    try
    {
    // const apiproducts=await axios.get("https://fakestoreapi.com/products")
    const apiproducts=await axios.get("http://localhost:8087/products/getAllProducts")
    console.log(apiproducts)
    setProducts(apiproducts.data)
    setBuproducts(apiproducts.data)
    const categories = [...new Set(apiproducts.data.map((product) => product.category))]?.map((cat) => ({ usercaption: cat }));
    setCategorylinks([...categories, { usercaption: "All" }]);
    }
    catch(error)
    {
      console.log(error)
    }
  }

    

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
    </>
    )
}

export default ShowProducts1
