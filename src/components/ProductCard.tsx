"use client";

import { useRouter } from "next/navigation";

export default function ProductCard({ product }: any) {
  const router = useRouter();

  const handleClick = () => {
    if (!product?._id) {
      console.log("ID GA ADA:", product);
      return;
    }

    const id =
      typeof product._id === "object"
        ? product._id.toString()
        : product._id;

    router.push(`/product/${id}`);
  };

  return (
    <div style={card} onClick={handleClick}>
      
      <img
      src={
      product.image && product.image !== ""
      ? product.image
      : "https://via.placeholder.com/300"
      }
        style={image}
      />

      <h3 style={name}>{product.name}</h3>
      <p style={price}>Rp {product.price}</p>

      <button
        style={btn}
        onClick={(e) => {
          e.stopPropagation();
          handleClick();
        }}
      >
        View Details
      </button>
    </div>
  );
}

/* STYLE */
const card: React.CSSProperties = {
  width: "220px",
  background: "white",
  padding: "15px",
  borderRadius: "12px",
  cursor: "pointer",
};

const image: React.CSSProperties = {
  width: "100%",
  height: "170px",
  objectFit: "cover",
  borderRadius: "10px",
};

const name: React.CSSProperties = {
  fontWeight: "bold",
};

const price: React.CSSProperties = {
  color: "green",
};

const btn: React.CSSProperties = {
  marginTop: "10px",
  width: "100%",
  background: "#3e2f2f",
  color: "white",
  border: "none",
  padding: "8px",
  borderRadius: "6px",
  cursor: "pointer",
};