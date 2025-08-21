"use client";
import { signIn } from "next-auth/react";
import { redirect } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
    const [form, setForm] = useState({ email: "", password: "" });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await signIn("credentials", {
            redirect: false,
            email: form.email,
            password: form.password,
        });
        if (result.error) {
            alert(result.error);
        } else {
            redirect('/products')
        }
    };

    return (
        <div className="p-6 max-w-sm mx-auto">
            <h1 className="text-2xl mb-4">Login</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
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
                <button type="submit" className="bg-green-600 text-white py-2">Login</button>
            </form>

            <div className="mt-4">
                <button onClick={() => signIn("google")} className="bg-red-600 text-white py-2 w-full">
                    Login with Google
                </button>
            </div>
        </div>
    );
}
