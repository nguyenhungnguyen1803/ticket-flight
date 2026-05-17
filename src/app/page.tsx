"use client";

import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import { PlaneTakeoff, ShieldCheck, Clock, CreditCard } from "lucide-react";
import { POPULAR_ROUTES } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { Plane } from 'lucide-react'

export default function Home() {
  return (
    <main style={{ minHeight: "100vh", background: "var(--bg-dark)" }}>
      <Navbar />

      {/* Hero Section */}
      <section
        className="hero-bg"
        style={{
          paddingTop: 140,
          paddingBottom: 100,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 10 }}>
          <div style={{ textAlign: "center", marginBottom: 48, maxWidth: 800, margin: "0 auto 48px auto" }}>
            <h1
              style={{
                fontSize: "3.5rem",
                fontWeight: 800,
                color: "var(--text-primary)",
                lineHeight: 1.1,
                marginBottom: 20,
                letterSpacing: "-0.02em",
              }}
            >
              Khám phá thế giới cùng <br />
              <span style={{ color: "var(--primary)" }}>TicketFlight</span>
            </h1>
            <p style={{ fontSize: "1.125rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Đặt vé máy bay dễ dàng, nhanh chóng với hàng ngàn ưu đãi mỗi ngày. 
              Trải nghiệm dịch vụ tuyệt vời từ khâu đặt vé đến khi kết thúc hành trình.
            </p>
          </div>

          <div style={{ maxWidth: 1000, margin: "0 auto" }}>
            <SearchBar />
          </div>
        </div>

        {/* Decorative elements */}
        <div style={{ position: "absolute", top: "20%", left: "5%", opacity: 0.1, zIndex: 1, pointerEvents: "none" }}>
          <PlaneTakeoff size={120} color="var(--primary)" />
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: "80px 24px", background: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <h2 style={{ fontSize: "2.25rem", fontWeight: 800, color: "var(--text-primary)", marginBottom: 16 }}>
              Tại sao chọn chúng tôi?
            </h2>
            <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)" }}>
              Dịch vụ hàng đầu, giá cả cạnh tranh, hỗ trợ 24/7
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 32 }}>
            {[
              { icon: ShieldCheck, title: "Thanh toán an toàn", desc: "Hệ thống bảo mật đa lớp, an toàn tuyệt đối" },
              { icon: Clock, title: "Đặt vé nhanh chóng", desc: "Hoàn tất đặt chỗ chỉ trong 2 phút" },
              { icon: CreditCard, title: "Giá tốt nhất", desc: "Cam kết không phí ẩn, giá vé rẻ nhất" },
              { icon: PlaneTakeoff, title: "Đa dạng lựa chọn", desc: "Hơn 50+ hãng hàng không nội địa & quốc tế" },
            ].map((f, i) => (
              <div key={i} style={{ textAlign: "center", padding: 32, background: "var(--bg-card2)", borderRadius: 24, border: "1px solid var(--border)", transition: "all 0.3s" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-10px)"; e.currentTarget.style.borderColor = "var(--primary)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(16,185,129,0.1)"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ width: 64, height: 64, borderRadius: 20, background: "rgba(16,185,129,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px auto", color: "var(--primary)" }}>
                  <f.icon size={32} />
                </div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                  {f.title}
                </h3>
                <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section style={{ padding: "80px 24px", background: "var(--bg-dark)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
            <div>
              <h2 style={{ fontSize: "2.25rem", fontWeight: 800, color: "var(--text-primary)", marginBottom: 12 }}>
                Điểm đến phổ biến
              </h2>
              <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)" }}>
                Những đường bay được yêu thích nhất tháng này
              </p>
            </div>
            <button style={{ background: "transparent", border: "1px solid var(--primary)", borderRadius: 10, padding: "10px 24px", color: "var(--primary)", fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }} onMouseEnter={(e) => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "white"; }} onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--primary)"; }}>
              Xem tất cả
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: 24 }}>
            {POPULAR_ROUTES.map((route, i) => (
              <div
                key={i}
                style={{
                  background: "white",
                  borderRadius: 24,
                  overflow: "hidden",
                  border: "1px solid var(--border)",
                  transition: "all 0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.08)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ height: 200, background: "var(--bg-card2)", position: "relative" }}>
                  {/* Dùng div màu hoặc mockup image ở đây vì chưa có ảnh thật */}
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.6))" }}></div>
                  <div style={{ position: "absolute", bottom: 20, left: 20, color: "white" }}>
                    <div style={{ fontSize: "1.5rem", fontWeight: 800 }}>{route.to.city}</div>
                    <div style={{ fontSize: "0.9rem", opacity: 0.9 }}>từ {route.from.city}</div>
                  </div>
                </div>
                <div style={{ padding: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: 4 }}>Giá từ</div>
                    <div style={{ color: "var(--danger)", fontSize: "1.25rem", fontWeight: 800 }}>
                      {formatCurrency(route.price)}
                    </div>
                  </div>
                  <button style={{ background: "rgba(16,185,129,0.1)", color: "var(--primary-dark)", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }} onMouseEnter={(e) => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "white"; }} onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(16,185,129,0.1)"; e.currentTarget.style.color = "var(--primary-dark)"; }}>
                    Đặt vé
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "var(--text-primary)", color: "white", padding: "80px 24px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 64 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
              <Plane size={28} color="var(--primary)" />
              <span style={{ fontFamily: "Outfit", fontWeight: 800, fontSize: 24 }}>TicketFlight</span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.6, marginBottom: 24 }}>
              Nền tảng đặt vé máy bay thông minh, giúp bạn tìm được chuyến bay ưng ý nhất với giá cả phải chăng.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 24 }}>Về chúng tôi</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, color: "rgba(255,255,255,0.7)" }}>
              <span style={{ cursor: "pointer" }}>Giới thiệu</span>
              <span style={{ cursor: "pointer" }}>Tuyển dụng</span>
              <span style={{ cursor: "pointer" }}>Báo chí</span>
            </div>
          </div>
          <div>
            <h4 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 24 }}>Hỗ trợ khách hàng</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, color: "rgba(255,255,255,0.7)" }}>
              <span style={{ cursor: "pointer" }}>Câu hỏi thường gặp</span>
              <span style={{ cursor: "pointer" }}>Quy định hành lý</span>
              <span style={{ cursor: "pointer" }}>Điều khoản sử dụng</span>
            </div>
          </div>
          <div>
            <h4 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 24 }}>Liên hệ</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, color: "rgba(255,255,255,0.7)" }}>
              <span>Hotline: 1900 1234</span>
              <span>Email: sp@ticketflight.vn</span>
              <span>Tầng 12, Tòa nhà ABC, Hà Nội</span>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 32, textAlign: "center", color: "rgba(255,255,255,0.5)", fontSize: "0.9rem" }}>
          &copy; 2026 TicketFlight. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
