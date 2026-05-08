import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return Response.json({ error: "User not found" }, { status: 400 });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return Response.json({ error: "Wrong password" }, { status: 400 });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET missing");
    }

    const token = jwt.sign(
    {
    id: user._id,
    name: user.name, 
    email: user.email,
    },
    process.env.JWT_SECRET!,
    { expiresIn: "7d" }
  );

    const res = Response.json({ message: "Login success" });

    res.headers.set(
      "Set-Cookie",
      `token=${token}; HttpOnly; Path=/; Max-Age=604800`
    );

    return res;
  } catch (err) {
    console.log("LOGIN ERROR:", err); 
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}