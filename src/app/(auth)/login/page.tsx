"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [type, setType] = useState<"success" | "error" | "">("");

  const handleLogin = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      
      localStorage.removeItem("guest");

      setType("success");
      setMessage("Login success!");

      setTimeout(() => router.push("/"), 1000);
    } else {
      setType("error");
      setMessage("Email atau password salah");
    }
  };

  return (
    <div style={containerStyle}>
      {/* LEFT */}
      <div style={leftStyle}>
        <h1 style={{ fontSize: "40px" }}>Welcome to</h1>
        <h1 style={{ fontSize: "42px", fontWeight: "bold" }}>
          Leeloo’s ThriftMarketplace
        </h1>
        <p style={{ marginTop: "10px", opacity: 0.7 }}>
          Find your style. Thrift your vibe.
        </p>
      </div>

      {/* RIGHT */}
      <div style={rightWrapper}>
        <form onSubmit={handleLogin} style={cardStyle}>
          <h2 style={{ marginBottom: "20px" }}>Login</h2>

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />

          <button style={buttonStyle}>Login</button>

          
          <button
            type="button"
            style={guestBtn}
            onClick={() => {
              localStorage.setItem("guest", "true");
              router.push("/");
            }}
          >
            Continue as Guest
          </button>

          
          {message && (
            <div
              style={{
                marginTop: "15px",
                padding: "10px",
                borderRadius: "8px",
                background: type === "success" ? "#d4edda" : "#f8d7da",
                color: type === "success" ? "#155724" : "#721c24",
                fontSize: "14px",
              }}
            >
              {message}
            </div>
          )}

          <p style={{ marginTop: "10px" }}>
            Don’t have account?{" "}
            <Link href="/register" style={{ color: "#8b6f47" }}>
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

/* ================= STYLE ================= */

const containerStyle: React.CSSProperties = {
  display: "flex",
  height: "100vh",
};

const leftStyle: React.CSSProperties = {
  flex: 1,
  background: "#3e2f2f",
  color: "white",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  padding: "60px",
};

const rightWrapper: React.CSSProperties = {
  flex: 1,
  background: "#f5f1ea",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const cardStyle: React.CSSProperties = {
  width: "360px",
  padding: "30px",
  background: "white",
  borderRadius: "16px",
  boxShadow: "0 15px 40px rgba(0,0,0,0.1)",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  border: "1px solid #e5ddd3",
  borderRadius: "10px",
  outline: "none",
};

const buttonStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px",
  background: "#3e2f2f",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
};

const guestBtn: React.CSSProperties = {
  marginTop: "10px",
  background: "transparent",
  border: "1px solid #3e2f2f",
  padding: "8px",
  borderRadius: "6px",
  cursor: "pointer",
};