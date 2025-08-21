import React from 'react'
import clientPromise from './mongodb'


export const collections = {
    users : "users", 
    products: "Products", 
}

export default async function dbConncect({collectionName}) {
  return await clientPromise.db("PL_Shop").collection(collectionName)
}
