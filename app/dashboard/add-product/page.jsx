"use client"
import { useSession } from 'next-auth/react';
import React, { useState } from 'react'
import { toast } from 'react-toastify';

export default function addProductPage() {
    const {data: session } = useSession(); 
    console.log(session)
    const [form, setForm] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        brand: "",
        productType: "",
        stockQuantity: "",
        countryOrigin: "",
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log(process.env.NEXT_PUBLIC_SERVER_URL)
        // const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/products`, {
        //     method: "POST",
        //     headers: { "Content-Type": "application/json" },
        //     body: JSON.stringify(form),
        // });

        // const data = await res.json();
        // setMessage(data.message);
        // toast(data.message)

        // if (res.ok) {
        //     setForm({
        //         name: "",
        //         description: "",
        //         price: "",
        //         category: "",
        //         brand: "",
        //         productType: "",
        //         stockQuantity: "",
        //         countryOrigin: "",
        //     });
        // }
    };
    return (
        <div>
            <div className="p-6 max-w-lg mx-auto">
                <h1 className="text-2xl font-bold mb-4">Add Product</h1>
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Name" className="border p-2" />
                    <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="border p-2" />
                    <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="Price" className="border p-2" />
                    <input type="text" name="category" value={form.category} onChange={handleChange} placeholder="Category" className="border p-2" />
                    <input type="text" name="brand" value={form.brand} onChange={handleChange} placeholder="Brand" className="border p-2" />
                    <input type="text" name="productType" value={form.productType} onChange={handleChange} placeholder="Product Type" className="border p-2" />
                    <input type="number" name="stockQuantity" value={form.stockQuantity} onChange={handleChange} placeholder="Stock Quantity" className="border p-2" />
                    <input type="text" name="countryOrigin" value={form.countryOrigin} onChange={handleChange} placeholder="Country of Origin" className="border p-2" />
                    <button type="submit" className="bg-blue-600 text-white py-2">Add Product</button>
                </form>

                {message && <p className="mt-3">{message}</p>}
            </div>
        </div>
    )
}
