"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowLeftRight, Users, Calendar, Search, ChevronDown, MapPin } from "lucide-react";
import AirportSearch from "./AirportSearch";
import { Airport } from "@/lib/data";
import { cn } from "@/lib/utils";

const today = new Date().toISOString().slice(0, 10);

export default function SearchBar() {
  const router = useRouter();
  const [tripType, setTripType] = useState<"one-way" | "round-trip">("one-way");
  const [from, setFrom] = useState<Airport | null>(null);
  const [to, setTo] = useState<Airport | null>(null);
  const [date, setDate] = useState(today);
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState({ adults: 1, children: 0, infants: 0 });
  const [seatClass, setSeatClass] = useState("economy");
  const [paxOpen, setPaxOpen] = useState(false);

  const totalPax = passengers.adults + passengers.children + passengers.infants;

  const swap = () => {
    const tmp = from;
    setFrom(to);
    setTo(tmp);
  };

  const handleSearch = () => {
    if (!from || !to || !date) {
      alert("Vui lòng chọn đầy đủ thông tin chuyến bay!");
      return;
    }
    const params = new URLSearchParams({
      from: from.code,
      to: to.code,
      date,
      returnDate: tripType === "round-trip" ? returnDate : "",
      adults: String(passengers.adults),
      children: String(passengers.children),
      infants: String(passengers.infants),
      class: seatClass,
      tripType,
    });
    router.push(`/search?${params.toString()}`);
  };

  const seatClasses = [
    { value: "economy", label: "Phổ thông" },
    { value: "business", label: "Thương gia" },
  ];

  return (
    <div
      style={{
        background: "var(--bg-card)",
        borderRadius: 24,
        padding: 32,
        boxShadow: "0 20px 40px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)",
        border: "1px solid var(--border)",
      }}
    >
      {/* Trip type tabs */}
      <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
        {(["one-way", "round-trip"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTripType(t)}
            style={{
              padding: "10px 24px",
              borderRadius: 12,
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 15,
              transition: "all 0.2s",
              background: tripType === t ? "rgba(16,185,129,0.1)" : "transparent",
              color: tripType === t ? "var(--primary-dark)" : "var(--text-secondary)",
            }}
          >
            {t === "one-way" ? "✈ Một chiều" : "🔄 Khứ hồi"}
          </button>
        ))}

        {/* Seat class */}
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          {seatClasses.map((sc) => (
            <button
              key={sc.value}
              onClick={() => setSeatClass(sc.value)}
              style={{
                padding: "8px 16px",
                borderRadius: 10,
                border: "1px solid",
                borderColor: seatClass === sc.value ? "var(--primary)" : "var(--border)",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: 14,
                transition: "all 0.2s",
                background: seatClass === sc.value ? "rgba(16,185,129,0.05)" : "transparent",
                color: seatClass === sc.value ? "var(--primary-dark)" : "var(--text-secondary)",
              }}
            >
              {sc.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main search row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr 1fr 1fr",
          gap: 16,
          alignItems: "end",
        }}
      >
        {/* From */}
        <AirportSearch
          id="airport-from"
          label="Điểm đi"
          placeholder="Chọn sân bay đi"
          value={from}
          onChange={setFrom}
          exclude={to?.code}
        />

        {/* Swap button */}
        <button
          onClick={swap}
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            background: "var(--bg-card2)",
            border: "1px solid var(--border)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginBottom: 2,
            transition: "all 0.3s",
            color: "var(--text-secondary)",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "white"; e.currentTarget.style.transform = "rotate(180deg)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "var(--bg-card2)"; e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.transform = "rotate(0deg)"; }}
        >
          <ArrowLeftRight size={20} />
        </button>

        {/* To */}
        <AirportSearch
          id="airport-to"
          label="Điểm đến"
          placeholder="Chọn sân bay đến"
          value={to}
          onChange={setTo}
          exclude={from?.code}
        />

        {/* Date */}
        <div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 600, marginBottom: 8 }}>
            {tripType === "round-trip" ? "Ngày đi" : "Ngày bay"}
          </div>
          <div style={{ position: "relative" }}>
            <Calendar
              size={18}
              style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--primary)", pointerEvents: "none" }}
            />
            <input
              type="date"
              value={date}
              min={today}
              onChange={(e) => setDate(e.target.value)}
              style={{
                width: "100%",
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: 14,
                padding: "16px 16px 16px 44px",
                color: "var(--text-primary)",
                fontSize: 15,
                fontWeight: 500,
                outline: "none",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onFocus={(e) => e.target.style.borderColor = "var(--primary)"}
              onBlur={(e) => e.target.style.borderColor = "var(--border)"}
            />
          </div>
        </div>

        {/* Passengers */}
        <div style={{ position: "relative" }}>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 600, marginBottom: 8 }}>
            Hành khách
          </div>
          <button
            onClick={() => setPaxOpen(!paxOpen)}
            style={{
              width: "100%",
              background: "var(--bg-card)",
              border: paxOpen ? "1px solid var(--primary)" : "1px solid var(--border)",
              borderRadius: 14,
              padding: "16px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "var(--text-primary)",
              transition: "all 0.2s",
            }}
          >
            <Users size={18} style={{ color: "var(--primary)" }} />
            <span style={{ fontSize: 15, fontWeight: 500, flex: 1, textAlign: "left" }}>{totalPax} hành khách</span>
            <ChevronDown size={16} style={{ color: "var(--text-secondary)", transform: paxOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }} />
          </button>

          <AnimatePresence>
            {paxOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                style={{
                  position: "absolute",
                  top: "calc(100% + 12px)",
                  right: 0,
                  width: 320,
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: 16,
                  padding: 24,
                  zIndex: 100,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                }}
              >
                {[
                  { key: "adults", label: "Người lớn", desc: "Từ 12 tuổi" },
                  { key: "children", label: "Trẻ em", desc: "2 - 11 tuổi" },
                  { key: "infants", label: "Em bé", desc: "Dưới 2 tuổi" },
                ].map(({ key, label, desc }) => (
                  <div key={key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 15, color: "var(--text-primary)" }}>{label}</div>
                      <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 2 }}>{desc}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <button
                        onClick={() => setPassengers(p => ({ ...p, [key]: Math.max(key === "adults" ? 1 : 0, p[key as keyof typeof p] - 1) }))}
                        style={{ width: 32, height: 32, borderRadius: 8, background: "var(--bg-card2)", border: "1px solid var(--border)", color: "var(--text-primary)", cursor: "pointer", fontSize: 18, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center" }}
                      >−</button>
                      <span style={{ width: 24, textAlign: "center", fontWeight: 700, fontSize: 15 }}>{passengers[key as keyof typeof passengers]}</span>
                      <button
                        onClick={() => setPassengers(p => ({ ...p, [key]: p[key as keyof typeof p] + 1 }))}
                        style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", color: "var(--primary-dark)", cursor: "pointer", fontSize: 18, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center" }}
                      >+</button>
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => setPaxOpen(false)}
                  style={{ width: "100%", background: "linear-gradient(135deg, var(--primary), var(--secondary))", border: "none", borderRadius: 12, padding: "12px", color: "white", fontWeight: 600, fontSize: 15, cursor: "pointer", marginTop: 8 }}
                >
                  Xong
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Return date if round-trip */}
      <AnimatePresence>
        {tripType === "round-trip" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{ marginTop: 16, overflow: "hidden" }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr", gap: 16 }}>
              <div style={{ gridColumn: "3 / span 1" }}>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 600, marginBottom: 8 }}>
                  Ngày về
                </div>
                <div style={{ position: "relative" }}>
                  <Calendar size={18} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--primary)", pointerEvents: "none" }} />
                  <input
                    type="date"
                    value={returnDate}
                    min={date || today}
                    onChange={(e) => setReturnDate(e.target.value)}
                    style={{ width: "100%", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: "16px 16px 16px 44px", color: "var(--text-primary)", fontSize: 15, fontWeight: 500, outline: "none", transition: "all 0.2s" }}
                    onFocus={(e) => e.target.style.borderColor = "var(--primary)"}
                    onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search button */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: 32 }}>
        <motion.button
          onClick={handleSearch}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{
            background: "linear-gradient(135deg, var(--primary), var(--secondary))",
            border: "none",
            borderRadius: 14,
            padding: "16px 48px",
            color: "white",
            fontSize: 16,
            fontWeight: 700,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            boxShadow: "0 8px 25px rgba(16,185,129,0.3)",
          }}
        >
          <Search size={20} />
          Tìm Chuyến Bay
        </motion.button>
      </div>
    </div>
  );
}
