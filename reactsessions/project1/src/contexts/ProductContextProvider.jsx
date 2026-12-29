import { useEffect, useState } from "react"
import ProductContext from "./ProductContext"
import axios from 'axios'

function ProductContextProvider({children}) 
{

    const [products, setProducts] = useState([])
    const car="Audi"
    const bike="Kawasaki Ninja"

    useEffect(
        ()=>{
            loadData()
        },[]                  
    )                         
                              

    async function loadData()
    {
    try
    {
    // const apiproducts=await axios.get("https://fakestoreapi.com/products")
    const apiproducts=await axios.get("http://localhost:8087/products/getAllProducts")
    console.log(apiproducts)
    setProducts(apiproducts.data)
    }
    catch(error)
    {
      console.log(error)
    }
  }

    let shared={products}

    return (
   
   <ProductContext.Provider value={shared}>		
    {children}
   </ProductContext.Provider>
  )



}

export default ProductContextProvider