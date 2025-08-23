import dbConncect, { collections } from "@/lib/dbConncect";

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
}
