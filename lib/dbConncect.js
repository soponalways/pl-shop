import React from 'react'
import clientPromise from './mongodb'


export const collections = {
    users : "users", 
    products: "Products", 
}

export default async function dbConncect(collectionName) {
    const client = await clientPromise; 
    const collection = client.db("PL_Shop").collection(collectionName)
  return collection; 
}
