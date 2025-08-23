import React from 'react'

export default async function ProductsPage() {
  const res = await fetch(`${process.env.SERVER_URL}/api/products`,{
    method: "GET", 
    "content-type": "application/json"
  } ); 
  const data = await res.json(); 
  console.log("Response on Products page", data)
  return (
    <div>ProductsPage</div>
  )
}
