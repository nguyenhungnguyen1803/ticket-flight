"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, User, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import { toast } from "react-hot-toast";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Đã có lỗi xảy ra");
        setLoading(false);
        return;
      }

      toast.success("Đăng ký thành công! Đang chuyển hướng...");
      setTimeout(() => {
        window.location.href = "/login";
      }, 1000);
    } catch (err) {
      toast.error("Không thể kết nối đến máy chủ");
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <div style={{ flex: 1, display: "flex", background: "var(--bg-card2)", paddingTop: 72 }}>
        {/* Left Side - Image/Banner */}
      <div className="hidden lg:block" style={{ flex: 1, background: "var(--primary)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(16,185,129,0.8), rgba(4,120,87,0.9))", zIndex: 1 }}></div>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop')", backgroundSize: "cover", backgroundPosition: "center" }}></div>
        <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", flexDirection: "column", justifyItems: "center", justifyContent: "center", padding: "60px", color: "white" }}>
          <h2 style={{ fontSize: "3rem", fontWeight: 800, marginBottom: 16, lineHeight: 1.1 }}>Bắt đầu hành trình của bạn.</h2>
          <p style={{ fontSize: "1.1rem", opacity: 0.9, maxWidth: 400, lineHeight: 1.6 }}>Trở thành viên của TicketFlight để tận hưởng các tính năng quản lý vé tiện lợi và nhận tin tức khuyến mãi sớm nhất.</p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "40px", position: "relative", zIndex: 10 }}>
        <div style={{ maxWidth: 400, margin: "0 auto", width: "100%" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "var(--text-primary)", marginBottom: 8 }}>Tạo tài khoản mới</h1>
          <p style={{ color: "var(--text-secondary)", marginBottom: 32 }}>Điền thông tin bên dưới để đăng ký.</p>

          <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 8 }}>Họ và tên</label>
              <div style={{ position: "relative" }}>
                <User size={18} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)" }} />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nhập họ và tên"
                  style={{ width: "100%", background: "white", border: "1px solid var(--border)", borderRadius: 12, padding: "14px 14px 14px 44px", fontSize: 15, outline: "none", transition: "border-color 0.2s" }}
                  onFocus={(e) => e.target.style.borderColor = "var(--primary)"}
                  onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 8 }}>Email</label>
              <div style={{ position: "relative" }}>
                <Mail size={18} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)" }} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập email của bạn"
                  style={{ width: "100%", background: "white", border: "1px solid var(--border)", borderRadius: 12, padding: "14px 14px 14px 44px", fontSize: 15, outline: "none", transition: "border-color 0.2s" }}
                  onFocus={(e) => e.target.style.borderColor = "var(--primary)"}
                  onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 8 }}>Mật khẩu</label>
              <div style={{ position: "relative" }}>
                <Lock size={18} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-secondary)" }} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Tạo mật khẩu (ít nhất 6 ký tự)"
                  style={{ width: "100%", background: "white", border: "1px solid var(--border)", borderRadius: 12, padding: "14px 14px 14px 44px", fontSize: 15, outline: "none", transition: "border-color 0.2s" }}
                  onFocus={(e) => e.target.style.borderColor = "var(--primary)"}
                  onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                background: "var(--primary)",
                color: "white",
                border: "none",
                borderRadius: 12,
                padding: "14px",
                fontSize: 16,
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 8,
                marginTop: 8,
                transition: "background 0.2s",
                opacity: loading ? 0.7 : 1,
              }}
              onMouseEnter={(e) => { if (!loading) e.currentTarget.style.background = "var(--primary-dark)"; }}
              onMouseLeave={(e) => { if (!loading) e.currentTarget.style.background = "var(--primary)"; }}
            >
              {loading ? "Đang xử lý..." : "Đăng ký"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div style={{ marginTop: 32, textAlign: "center", fontSize: 14, color: "var(--text-secondary)" }}>
            Đã có tài khoản? <Link href="/login" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "none" }}>Đăng nhập ngay</Link>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
