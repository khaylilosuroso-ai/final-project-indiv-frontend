import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import mongoose from "mongoose";

export async function GET(req: Request, context: any) {
  try {
    await connectDB();

    
    const params = await context.params;
    const id = params.id;

    console.log("ID MASUK:", id);

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return Response.json({ error: "Invalid ID" }, { status: 400 });
    }

    const product = await Product.findById(id).lean();

    if (!product) {
      return Response.json({ error: "Not found" }, { status: 404 });
    }

    return Response.json(product);
  } catch (err) {
    console.log("ERROR:", err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}