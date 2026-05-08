import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";

export async function GET() {
  try {
    await connectDB();
    const products = await Product.find().sort({ createdAt: -1 });
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const newProduct = await Product.create({
      name: body.name,
      price: Number(body.price),
      desc: body.desc,
      image: body.image || "https://via.placeholder.com/300", 
      category: body.category?.toLowerCase().trim(),
    });

    return NextResponse.json(newProduct);
  } catch (error) {
    console.log("CREATE ERROR:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}