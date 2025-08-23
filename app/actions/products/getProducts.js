import dbConncect, { collections } from "@/lib/dbConncect"

export const getProducts = async () => {
    try {
        const productCollections = await dbConncect(collections.products); 
        const data = await productCollections.find().toArray(); 
        return data; 
    } catch (error) {
        return []
    }
}