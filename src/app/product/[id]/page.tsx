"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();

  const id = Array.isArray(params?.id)
    ? params.id[0]
    : params?.id;

  const [product, setProduct] = useState<any>(null);
  const [notif, setNotif] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();

        if (!data.error) {
          setProduct(data);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchProduct();
  }, [id]);

  
  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    setNotif("Added to cart!");
    setTimeout(() => setNotif(""), 1500);
  };

  if (!product) return <p style={{ padding: 40 }}>Loading...</p>;

  return (
    <div style={{ padding: "40px" }}>
      <button onClick={() => router.back()}>← Back</button>

      <div
        style={{
          display: "flex",
          gap: "40px",
          marginTop: "20px",
        }}
      >
        {/* IMAGE */}
        <img
          src={product.image || "/no-image.png"}
          style={{
            width: "300px",
            height: "300px",
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />

        {/* DETAIL */}
        <div>
          <h2 style={{ fontSize: "28px", fontWeight: "bold" }}>
            {product.name}
          </h2>

          <p style={{ marginTop: "10px", color: "#666" }}>
            {product.desc || "No description"}
          </p>

          <h3
            style={{
              color: "green",
              marginTop: "20px",
              fontSize: "22px",
            }}
          >
            Rp {product.price}
          </h3>

          
          <button
            onClick={handleAddToCart}
            style={{
              marginTop: "20px",
              background: "#3e2f2f",
              color: "white",
              padding: "10px 20px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Add to Cart
          </button>

          
          {notif && (
            <p style={{ marginTop: "10px", fontSize: "14px" }}>
              {notif}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}