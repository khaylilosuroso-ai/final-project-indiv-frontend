"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SellPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  const [message, setMessage] = useState("");
  const [type, setType] = useState<"success" | "error" | "">("");

  // auto hide notif
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  useEffect(() => {
  const isGuest = localStorage.getItem("guest");

  if (isGuest) {
    alert("please login to sell products");
    window.location.href = "/login";
  }
    }, []);

  // convert file → base64
  const handleImage = (e: any) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result as string);
    };

    if (file) reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        price: Number(price),
        desc,
        category,
        image,
      }),
    });

    if (res.ok) {
      setType("success");
      setMessage("Product berhasil ditambahkan!");
      setTimeout(() => router.push("/"), 1200);
    } else {
      setType("error");
      setMessage("Gagal menambahkan produk");
    }
  };

  return (
    <div style={container}>
      <div style={card}>
        <h1 style={{ marginBottom: "20px" }}>Sell Product</h1>

        <form onSubmit={handleSubmit} style={form}>
          <input
            placeholder="Product Name"
            style={input}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Price"
            style={input}
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            placeholder="Description"
            style={input}
            onChange={(e) => setDesc(e.target.value)}
          />

            <select
                style={input}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
            <option value="">Select Category</option>
            <option value="tops">tops</option>
            <option value="pants">pants</option>
            <option value="shoes">shoes</option>
            <option value="accessories">accessories</option>
          </select>

          {/* Upload image */}
          <input type="file" accept="image/*" onChange={handleImage} />

          {/* Preview */}
          {image && (
            <img
              src={image}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />
          )}

          <button style={button}>Add Product</button>

          {/*  NOTIF UI */}
          {message && (
            <div
              style={{
                marginTop: "10px",
                padding: "10px",
                borderRadius: "8px",
                background: type === "success" ? "#e6f4ea" : "#fdecea",
                color: type === "success" ? "#1e7e34" : "#c0392b",
                fontSize: "14px",
                textAlign: "center",
              }}
            >
              {message}
            </div>
          )}
        </form>

        <button style={backBtn} onClick={() => router.push("/")}>
           Back to Home
        </button>
      </div>
    </div>
  );
}

/* STYLE */

const container: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  background: "#f5f1ea",
};

const card: React.CSSProperties = {
  background: "white",
  padding: "30px",
  borderRadius: "16px",
  width: "350px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
};

const form: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const input: React.CSSProperties = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const button: React.CSSProperties = {
  background: "#3e2f2f",
  color: "white",
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
};

const backBtn: React.CSSProperties = {
  marginTop: "15px",
  background: "transparent",
  border: "none",
  color: "#3e2f2f",
  cursor: "pointer",
};