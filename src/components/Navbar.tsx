"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Plane, Phone, User, LogOut } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    fetch("/api/auth/me")
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data?.user) {
          setUser(data.user);
        }
      })
      .catch(console.error);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      window.location.href = "/";
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 999,
        background: scrolled ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.7)",
        backdropFilter: "blur(20px)",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.05)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", height: 72, gap: 32 }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            background: "linear-gradient(135deg, var(--primary), var(--secondary))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 10px rgba(16,185,129,0.3)",
          }}>
            <Plane size={24} color="white" />
          </div>
          <div>
            <span style={{ fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: 22, color: "var(--text-primary)" }}>
              Ticket
            </span>
            <span style={{ fontFamily: "Outfit, sans-serif", fontWeight: 800, fontSize: 22, color: "var(--primary)" }}>
              Flight
            </span>
          </div>
        </Link>

        {/* Nav links */}
        <div style={{ display: "flex", gap: 8, marginLeft: 24 }}>
          {[
            { href: "/", label: "Trang chủ" },
            { href: "/search", label: "Tìm chuyến bay" },
            { href: "/manage", label: "Quản lý đặt chỗ" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                color: "var(--text-secondary)",
                textDecoration: "none",
                fontSize: 15,
                fontWeight: 600,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "var(--primary)"; e.currentTarget.style.background = "rgba(16,185,129,0.08)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.background = "transparent"; }}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 16 }}>
          <a href="tel:19001234" style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--text-secondary)", textDecoration: "none", fontSize: 15, fontWeight: 600 }}>
            <Phone size={16} color="var(--primary)" />
            1900 1234
          </a>
          <div style={{ width: 1, height: 24, background: "var(--border)" }}></div>
          {user ? (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", color: "var(--text-primary)", fontWeight: 600 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(16,185,129,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)" }}>
                  <User size={18} />
                </div>
                <span>{user.name || "Hồ sơ"}</span>
              </div>
              <button
                onClick={handleLogout}
                style={{
                  background: "transparent",
                  border: "1px solid var(--danger, #ef4444)",
                  borderRadius: 10,
                  padding: "8px 16px",
                  color: "var(--danger, #ef4444)",
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  display: "flex",
                  alignItems: "center",
                  gap: 6
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "var(--danger, #ef4444)"; e.currentTarget.style.color = "white"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--danger, #ef4444)"; }}
              >
                <LogOut size={16} />
                Đăng xuất
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                style={{
                  background: "transparent",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  padding: "10px 20px",
                  color: "var(--text-primary)",
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--primary)"; e.currentTarget.style.color = "var(--primary)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-primary)"; }}
              >
                Đăng nhập
              </Link>
              <Link
                href="/register"
                style={{
                  background: "linear-gradient(135deg, var(--primary), var(--secondary))",
                  border: "none",
                  borderRadius: 10,
                  padding: "10px 20px",
                  color: "white",
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: "pointer",
                  boxShadow: "0 4px 15px rgba(16,185,129,0.3)",
                  transition: "all 0.2s",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(16,185,129,0.4)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 15px rgba(16,185,129,0.3)"; }}
              >
                Đăng ký
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
