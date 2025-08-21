"use client";
import { redirect } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });
        console.log("Resonponse When Post User DAta", res)
        // Navigate when Successfullt Registered
        if(res.status === 201) {
            redirect('/products'); 
        }
        const data = await res.json();
        setMessage(data.message);
    };

    return (
        <div className="p-6 max-w-sm mx-auto">
            <h1 className="text-2xl md:text-3xl text-center font-bold md:font-black mb-4 md:mb-6">Register</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                    type="text"
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="border p-2"
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="border p-2"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="border p-2"
                />
                <button type="submit" className="bg-blue-600 text-white py-2">Register</button>
            </form>
            {message && <p className="mt-3">{message}</p>}
        </div>
    );
}
