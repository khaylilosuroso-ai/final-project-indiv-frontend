"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [notif, setNotif] = useState("");
  const router = useRouter();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(storedCart);
  }, []);

  const removeItem = (index: number) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = async () => {
    try {
      if (cart.length === 0) {
        setNotif("Cart kosong!");
        return;
      }

      const items = cart.map((item) => ({
        productId: item._id,
        name: item.name,
        price: item.price,
        image: item.image || "https://via.placeholder.com/100",
        qty: 1,
      }));

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items,
          total,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Checkout gagal");
      }

      setNotif("Checkout berhasil!");

      localStorage.removeItem("cart");
      setCart([]);

      
      setTimeout(() => {
        router.push("/profile");
      }, 1000);

    } catch (err: any) {
      setNotif(err.message);
    }
  };

  return (
    <div style={container}>
      <h1 style={title}>Your Cart</h1>

      {notif && <div style={toast}>{notif}</div>}

      {cart.length === 0 ? (
        <p style={empty}>Cart is empty</p>
      ) : (
        <>
          <div style={list}>
            {cart.map((item, i) => (
              <div key={i} style={card}>
                <img
                  src={
                    item.image && item.image !== ""
                      ? item.image
                      : "https://via.placeholder.com/120"
                  }
                  style={image}
                />

                <div style={info}>
                  <h3>{item.name}</h3>
                  <p style={price}>Rp {item.price}</p>

                  <button
                    style={removeBtn}
                    onClick={() => removeItem(i)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={summary}>
            <h2>Total: Rp {total}</h2>

            <button style={checkoutBtn} onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/* STYLE */

const container: React.CSSProperties = { padding: "40px" };

const title: React.CSSProperties = {
  fontSize: "28px",
  marginBottom: "20px",
};

const empty: React.CSSProperties = {
  opacity: 0.6,
};

const list: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const card: React.CSSProperties = {
  display: "flex",
  gap: "20px",
  padding: "15px",
  borderRadius: "12px",
  background: "#f5f1ea",
};

const image: React.CSSProperties = {
  width: "120px",
  height: "120px",
  objectFit: "cover",
  borderRadius: "10px",
};

const info: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

const price: React.CSSProperties = {
  color: "green",
  fontWeight: "bold",
};

const removeBtn: React.CSSProperties = {
  background: "#3e2f2f",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer",
};

const summary: React.CSSProperties = {
  marginTop: "30px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const checkoutBtn: React.CSSProperties = {
  background: "black",
  color: "white",
  padding: "10px 20px",
  borderRadius: "8px",
  cursor: "pointer",
};

const toast: React.CSSProperties = {
  background: "#3e2f2f",
  color: "white",
  padding: "10px",
  marginBottom: "20px",
};