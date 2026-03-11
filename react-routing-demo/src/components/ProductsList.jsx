import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'

function ProductsList() {

  let [products,setProducts]=useState([])
  let [loading,setLoading] =useState(false)
  let [error,setError] = useState(null)

  // ADDED STATES
  let [filteredProducts,setFilteredProducts]=useState([])
  let [category,setCategory]=useState("all")

  const navigate=useNavigate()

  //navigate to product components
  const gotoProduct=(productObj)=>{
    //navigation logic
    //while navigating,transfer productObj with it
    navigate('/product',{state:{product:productObj}})
  }

  useEffect(()=>{
    setLoading(true)

    async function getProducts() {
      try {
        let res=await fetch("https://fakestoreapi.com/products")

        if (res.status===200){
          let productsData = await res.json()

          setProducts(productsData)

          // ADDED (initial display all products)
          setFilteredProducts(productsData)

        } else {
          throw new Error("Failed to fetch")
        }
      } catch (err) {
        setError(err)
      } finally{
        setLoading(false)
      }
    }
    getProducts()
  },[])

  // ADDED: create dynamic categories
  const categories = ["all", ...new Set(products.map(p => p.category))]

  // ADDED: category filter logic
  const handleCategoryChange = (e) => {
    const selected = e.target.value
    setCategory(selected)

    if(selected === "all"){
      setFilteredProducts(products)
    }else{
      const filtered = products.filter(
        product => product.category === selected
      )
      setFilteredProducts(filtered)
    }
  }

  if(loading===true){
    return <p className='text-center text-2xl text-blue-300'>Loading...</p>
  }

  if (error!==null){
    return <p className='text-2xl text-center text-red-500'>{error.message}</p>
  }

  return (
    <div >

      {/* REPLACED SEARCH INPUT WITH CATEGORY SELECT */}
      <div className='text-center br'>
        <select
          value={category}
          onChange={handleCategoryChange}
          className="p-2 border-2 rounded-xl"
        >
          {
            categories.map((cat,index)=>(
              <option key={index} value={cat}>{cat}</option>
            ))
          }
        </select>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 px-10 py-5  '>
        {
          /* IMPORTANT CHANGE: products -> filteredProducts */
          filteredProducts.map(productObj=>
            <div key={productObj.id} onClick={()=>gotoProduct(productObj)} className='rounded-4xl p-10 shadow-xl text-center bg-white'>
              <img src={productObj.image} alt="" className='object-contain h-90 mx-auto pb-5' />
              <p>{productObj.title}</p>
            </div>)
        }
      </div>
    </div>
  )
}

export default ProductsList