"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  const router = useRouter();

  const isGuest =
    typeof window !== "undefined" && localStorage.getItem("guest");

  useEffect(() => {
    if (isGuest) return;

    
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setUser(data.user));

    
    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .finally(() => setLoadingOrders(false));
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout");
    localStorage.removeItem("guest");
    router.push("/login");
  };

  
  if (isGuest) {
    return (
      <div style={guestContainer}>
        <div style={guestCard}>
          <h2 style={guestTitle}>Guest Mode</h2>

          <p style={guestText}>
            You are currently browsing as a guest.
            <br />
            Login to unlock full features.
          </p>

          <button
            style={loginBtn}
            onClick={() => router.push("/login")}
          >
            Login Now
          </button>
        </div>
      </div>
    );
  }

  if (!user) return <p style={{ padding: "40px" }}>Loading...</p>;

  return (
    <div style={container}>
      
      <div style={card}>
        <h2 style={title}>My Profile</h2>

        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>

        <button style={logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>

      
      <div style={orderSection}>
        <h2 style={title}>Order History</h2>

        {loadingOrders ? (
          <p>Loading orders...</p>
        ) : orders.length === 0 ? (
          <p style={empty}>Belum ada order</p>
        ) : (
          <div style={orderList}>
            {orders.map((order) => (
              <div key={order._id} style={orderCard}>
                <div style={orderHeader}>
                  <span>Status: {order.status}</span>
                  <span>Rp {order.total}</span>
                </div>

                <p style={date}>
                  {new Date(order.createdAt).toLocaleString()}
                </p>

                <div style={items}>
                  {order.items.map((item: any, i: number) => (
                    <div key={i} style={itemRow}>
                      <img
                        src={
                          item.image && item.image !== ""
                            ? item.image
                            : "https://via.placeholder.com/60"
                        }
                        style={image}
                      />

                      <div>
                        <p>{item.name}</p>
                        <p style={price}>Rp {item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= STYLE ================= */

const container: React.CSSProperties = {
  padding: "40px",
  background: "#f5f1ea",
  minHeight: "100vh",
};

const card: React.CSSProperties = {
  background: "#fff",
  padding: "25px",
  borderRadius: "14px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  marginBottom: "30px",
};

const orderSection: React.CSSProperties = {
  background: "#fff",
  padding: "25px",
  borderRadius: "14px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
};

const title: React.CSSProperties = {
  marginBottom: "15px",
  color: "#3e2f2f",
};

const logoutBtn: React.CSSProperties = {
  marginTop: "15px",
  background: "#3e2f2f",
  color: "white",
  padding: "8px 16px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
};

const orderList: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const orderCard: React.CSSProperties = {
  border: "1px solid #eee",
  borderRadius: "10px",
  padding: "15px",
};

const orderHeader: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  fontWeight: "bold",
};

const date: React.CSSProperties = {
  fontSize: "12px",
  color: "#666",
  marginTop: "5px",
};

const items: React.CSSProperties = {
  marginTop: "10px",
};

const itemRow: React.CSSProperties = {
  display: "flex",
  gap: "10px",
  marginTop: "10px",
  alignItems: "center",
};

const image: React.CSSProperties = {
  width: "60px",
  height: "60px",
  objectFit: "cover",
  borderRadius: "6px",
};

const price: React.CSSProperties = {
  color: "green",
};

const empty: React.CSSProperties = {
  opacity: 0.6,
};

/* GUEST UI */

const guestContainer: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  background: "#f5f1ea",
};

const guestCard: React.CSSProperties = {
  background: "#fff",
  padding: "40px",
  borderRadius: "16px",
  width: "400px",
  textAlign: "center",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
};

const guestTitle: React.CSSProperties = {
  marginBottom: "10px",
  color: "#3e2f2f",
};

const guestText: React.CSSProperties = {
  marginBottom: "20px",
  opacity: 0.7,
  lineHeight: "1.5",
};

const loginBtn: React.CSSProperties = {
  background: "#3e2f2f",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "8px",
  cursor: "pointer",
};