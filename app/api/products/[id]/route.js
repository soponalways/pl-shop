import dbConncect, { collections } from "@/lib/dbConncect";
import { ObjectId } from "mongodb";

export async function GET(req, { params }) {
    try {
        const { id } =await params;

        // validate ID
        if (!ObjectId.isValid(id)) {
            return new Response(JSON.stringify({ message: "Invalid ID" }), { status: 400 });
        }

        const productsCollection = await dbConncect(collections.products); 
        const product = await productsCollection.findOne({ _id: new ObjectId(id) });

        if (!product) {
            return new Response(JSON.stringify({ message: "Product not found" }), { status: 404 });
        }

        return new Response(JSON.stringify(product), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (err) {
        return new Response(JSON.stringify({ message: err.message }), { status: 500 });
    }
}
