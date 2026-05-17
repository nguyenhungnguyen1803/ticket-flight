"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, X } from "lucide-react";
import { AIRPORTS, Airport } from "@/lib/data";

interface AirportSearchProps {
  label: string;
  placeholder: string;
  value: Airport | null;
  onChange: (airport: Airport) => void;
  exclude?: string;
  id: string;
}

export default function AirportSearch({
  label,
  placeholder,
  value,
  onChange,
  exclude,
  id,
}: AirportSearchProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = AIRPORTS.filter(
    (a) =>
      a.code !== exclude &&
      (a.city.toLowerCase().includes(query.toLowerCase()) ||
        a.name.toLowerCase().includes(query.toLowerCase()) ||
        a.code.toLowerCase().includes(query.toLowerCase()))
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (airport: Airport) => {
    onChange(airport);
    setOpen(false);
    setQuery("");
  };

  return (
    <div ref={containerRef} className="relative" style={{ position: "relative" }}>
      <div className="mb-1" style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 600, marginBottom: 8 }}>
        {label}
      </div>
      <button
        id={id}
        type="button"
        onClick={() => {
          setOpen(true);
          setTimeout(() => inputRef.current?.focus(), 100);
        }}
        style={{
          width: "100%",
          background: "var(--bg-card)",
          border: open ? "1px solid var(--primary)" : "1px solid var(--border)",
          borderRadius: 14,
          padding: "12px 16px",
          textAlign: "left",
          cursor: "pointer",
          transition: "all 0.2s",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
        onMouseEnter={(e) => { if (!open) e.currentTarget.style.borderColor = "var(--primary)"; }}
        onMouseLeave={(e) => { if (!open) e.currentTarget.style.borderColor = "var(--border)"; }}
      >
        <MapPin size={20} style={{ color: "var(--primary)", flexShrink: 0 }} />
        {value ? (
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2 }}>
              {value.city} <span style={{ color: "var(--text-secondary)", fontSize: 14, fontWeight: 500 }}>({value.code})</span>
            </div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 2 }}>{value.name}</div>
          </div>
        ) : (
          <span style={{ color: "var(--text-secondary)", fontSize: 15, fontWeight: 500 }}>{placeholder}</span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            style={{
              position: "absolute",
              top: "calc(100% + 12px)",
              left: 0,
              width: 320,
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              zIndex: 1000,
              boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              overflow: "hidden",
            }}
          >
            <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", background: "var(--bg-card2)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, padding: "8px 12px" }}>
                <Search size={16} style={{ color: "var(--primary)" }} />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm thành phố hoặc mã sân bay..."
                  style={{
                    background: "none",
                    border: "none",
                    outline: "none",
                    color: "var(--text-primary)",
                    fontSize: 14,
                    flex: 1,
                  }}
                />
                {query && (
                  <button onClick={() => setQuery("")} style={{ background: "none", border: "none", cursor: "pointer" }}>
                    <X size={16} style={{ color: "var(--text-secondary)" }} />
                  </button>
                )}
              </div>
            </div>
            <div style={{ maxHeight: 280, overflowY: "auto", padding: "8px 0" }}>
              {filtered.map((airport) => (
                <button
                  key={airport.code}
                  type="button"
                  onClick={() => handleSelect(airport)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    width: "100%",
                    padding: "12px 20px",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-card2)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: "rgba(16,185,129,0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 14,
                      fontWeight: 700,
                      color: "var(--primary-dark)",
                      flexShrink: 0,
                    }}
                  >
                    {airport.code}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: 15 }}>
                      {airport.city}
                    </div>
                    <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 2 }}>
                      {airport.name} • {airport.country}
                    </div>
                  </div>
                </button>
              ))}
              {filtered.length === 0 && (
                <div style={{ padding: 30, textAlign: "center", color: "var(--text-secondary)", fontSize: 14 }}>
                  Không tìm thấy sân bay phù hợp
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
