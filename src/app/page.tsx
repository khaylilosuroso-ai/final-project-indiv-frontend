"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFiltered(data);
      });
  }, []);

  const handleFilter = (cat: string) => {
    setCategory(cat);

    if (cat === "all") {
      setFiltered(products);
    } else {
      setFiltered(products.filter((p) => p.category === cat));
    }
  };

  return (
    <div style={container}>
      <h1 style={title}>Thrift Marketplace</h1>

      {/* FILTER */}
      <div style={filterWrapper}>
        {["all", "tops", "pants", "shoes", "accessories"].map((cat) => (
          <button
            key={cat}
            onClick={() => handleFilter(cat)}
            style={{
              ...filterBtn,
              background: category === cat ? "#3e2f2f" : "transparent",
              color: category === cat ? "white" : "#3e2f2f",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 🔥 BALIK KE WRAP (KAYAK SEBELUMNYA) */}
      <div style={list}>
        {filtered.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}

/* STYLE */

const container: React.CSSProperties = {
  padding: "40px",
  background: "#f5f1ea",
};

const title: React.CSSProperties = {
  fontSize: "28px",
  marginBottom: "20px",
};

const filterWrapper: React.CSSProperties = {
  display: "flex",
  gap: "10px",
  marginBottom: "30px",
};

const filterBtn: React.CSSProperties = {
  padding: "6px 14px",
  borderRadius: "20px",
  border: "1px solid #3e2f2f",
  cursor: "pointer",
};

const list: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "20px",
};