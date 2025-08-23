import dbConncect, { collections } from "@/lib/dbConncect";
import { revalidatePath } from "next/cache";

export async function GET() {
    try {
        
        const usersCollection =await dbConncect(collections.products); 
        const products =await usersCollection.find({}).toArray();

        return new Response(JSON.stringify(products), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (err) {
        return new Response(JSON.stringify({ message: err.message }), { status: 500 });
    }
}; 


export async function POST(req) {
    try {
        const body = await req.json();
        const { name, description, price, category, brand, productType, stockQuantity, countryOrigin } = body;

        if (!name || !description || !price || !category || !brand || !productType || !stockQuantity || !countryOrigin) {
            return new Response(JSON.stringify({ message: "Missing fields" }), { status: 400 });
        }

        const newProduct = {
            name,
            description,
            price: parseFloat(price),
            category,
            brand,
            productType,
            stockQuantity: parseInt(stockQuantity),
            countryOrigin,
            createdAt: new Date(),
        };

        const productsCollection = await dbConncect(collections.products); 
        const result = await productsCollection.insertOne(newProduct);
        revalidatePath('/products')

        return new Response(JSON.stringify({ message: "Product added", productId: result.insertedId }), { status: 201 });
    } catch (err) {
        return new Response(JSON.stringify({ message: err.message }), { status: 500 });
    }
}
