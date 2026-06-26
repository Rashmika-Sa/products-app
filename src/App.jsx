import React from 'react'
import {useEffect, useState} from 'react'

export default function App(){
  const [products, setProducts]= useState([])
  const [loading, setLoading]= useState(true);
  const [error, setError]= useState(null);

  useEffect(()=>{
    fetch('https://dummyjson.com/products')
      .then((result)=>result.json())
      .then((data)=>{
        setTimeout(()=>{
          setProducts(data.products)
          setLoading(false)
        }, 3000);
      })

      .catch((err)=>{
        setError(err.message);
        setLoading(false);
      })

  },[])

  if (loading) return <h1>Loading.....</h1>
  if (error) return <h1>Error:{error}</h1>
  return(
    <div>
      <h1> Product List</h1>
      <ul>
        {products.map((prod)=>(
          <li key = {prod.id}>
            
            <img src = {prod.thumbnail}/>
            <h4>{prod.title}</h4>
          </li>
        ))}
      </ul>
    </div>
  )

}