"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  
  const hideRoutes = ["/login", "/register", "/sell"];
  if (hideRoutes.includes(pathname)) return null;

  return (
    <nav style={navStyle}>
      <h2 style={logoStyle}>Leeloo’s ThriftMarket</h2>

      <div style={menuStyle}>
        <Link href="/" style={linkStyle}>
          Home
        </Link>

        <Link href="/cart">
          <img src="/icons/cart.png" style={iconStyle} />
        </Link>

        <Link href="/sell" style={sellBtn}>
          Sell
        </Link>

        
        <Link href="/profile">
          <img src="/icons/profile.png" style={iconStyle} />
        </Link>
      </div>
    </nav>
  );
}

/* STYLE */

const navStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 30px",
  background: "#f5f1ea",
  borderBottom: "1px solid #e5ddd3",
};

const logoStyle: React.CSSProperties = {
  color: "#3e2f2f",
};

const menuStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "20px",
};

const linkStyle: React.CSSProperties = {
  textDecoration: "none",
  color: "#3e2f2f",
};

const iconStyle: React.CSSProperties = {
  width: "28px",
  height: "28px",
  cursor: "pointer",
};

const sellBtn: React.CSSProperties = {
  background: "#3e2f2f",
  color: "white",
  padding: "6px 14px",
  borderRadius: "8px",
  textDecoration: "none",
};