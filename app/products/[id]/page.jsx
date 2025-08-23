import React from 'react'

export default async function productPage({ params }) {
    const { id } = await params; 
    const res = await fetch(`${process.env.SERVER_URL}/api/products/${id}`);
    const product = await res.json();
    return (
        <div>
            <div className="p-6 max-w-lg mx-auto bg-white shadow rounded">
                <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
                <p className="text-gray-700 mb-4">{product.description}</p>

                <div className="space-y-2">
                    <p><span className="font-semibold">Price:</span> ${product.price}</p>
                    <p><span className="font-semibold">Category:</span> {product.category}</p>
                    <p><span className="font-semibold">Brand:</span> {product.brand}</p>
                    <p><span className="font-semibold">Type:</span> {product.productType}</p>
                    <p><span className="font-semibold">Stock:</span> {product.stockQuantity}</p>
                    <p><span className="font-semibold">Origin:</span> {product.countryOrigin}</p>
                </div>
            </div>
        </div>
    )
}
