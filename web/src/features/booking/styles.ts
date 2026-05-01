import type { CSSProperties } from "react";

export const b: Record<string, CSSProperties> = {
  page: { fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#f8fafc", minHeight: "100vh", color: "#111827", paddingBottom: 64 },

  shell: { maxWidth: 1100, margin: "0 auto", padding: "32px 24px", display: "grid", gridTemplateColumns: "minmax(0, 1fr) 320px", gap: 24, alignItems: "start" },
  shellMain: { display: "flex", flexDirection: "column", gap: 20, minWidth: 0 },
  shellSide: { position: "sticky", top: 80 },

  card: { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 14, padding: "20px 22px", boxShadow: "0 1px 6px rgba(0,0,0,0.04)" },
  cardTitle: { fontSize: 16, fontWeight: 800, color: "#0f172a", margin: "0 0 4px" },
  cardHint: { fontSize: 13, color: "#64748b", margin: "0 0 16px" },

  // Flight summary
  flightTopRow: { display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 12 },
  flightId: { fontSize: 22, fontWeight: 800, color: "#1d4ed8", letterSpacing: "-0.5px" },
  flightStatus: { fontSize: 12, fontWeight: 700, padding: "3px 10px", borderRadius: 20, background: "#dcfce7", color: "#166534" },
  flightRoute: { display: "flex", alignItems: "center", gap: 16, marginTop: 16, flexWrap: "wrap" },
  flightCity: { display: "flex", flexDirection: "column" },
  flightTime: { fontSize: 22, fontWeight: 700, color: "#0f172a" },
  flightAirport: { fontSize: 13, color: "#64748b" },
  flightArrow: { color: "#94a3b8", fontSize: 20 },
  flightMeta: { marginTop: 14, display: "flex", gap: 24, flexWrap: "wrap", fontSize: 13, color: "#475569" },

  // Form
  formGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 },
  field: { display: "flex", flexDirection: "column", gap: 4 },
  fieldLabel: { fontSize: 12, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.4px" },
  fieldInput: { padding: "10px 12px", border: "1.5px solid #e5e7eb", borderRadius: 8, fontSize: 14, color: "#111827", outline: "none", background: "#fafafa" },

  // Seat picker
  seatLegend: { display: "flex", gap: 16, marginBottom: 16, fontSize: 12, color: "#475569", flexWrap: "wrap" },
  seatLegendItem: { display: "flex", alignItems: "center", gap: 6 },
  seatLegendSwatch: { width: 14, height: 14, borderRadius: 4, border: "1px solid rgba(0,0,0,0.1)" },
  cabin: { display: "flex", flexDirection: "column", gap: 6, alignItems: "center" },
  rowLabel: { fontSize: 11, color: "#94a3b8", width: 16, textAlign: "center" },
  cabinRow: { display: "flex", gap: 6, alignItems: "center" },
  aisle: { width: 18 },
  seat: { width: 30, height: 30, borderRadius: 6, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", border: "1.5px solid", transition: "transform 0.05s, background 0.15s" },
  seatAvailable: { background: "#fff", borderColor: "#cbd5e1", color: "#475569" },
  seatExit: { background: "#fef9c3", borderColor: "#fde047", color: "#854d0e" },
  seatOccupied: { background: "#e2e8f0", borderColor: "#cbd5e1", color: "#94a3b8", cursor: "not-allowed" },
  seatSelected: { background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)", borderColor: "#1d4ed8", color: "#fff" },
  seatStatusLine: { marginTop: 14, fontSize: 13, color: "#475569" },

  // Add-ons
  optionGroup: { display: "flex", flexDirection: "column", gap: 8 },
  optionRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", border: "1.5px solid #e5e7eb", borderRadius: 8, cursor: "pointer", background: "#fff" },
  optionRowActive: { borderColor: "#1d4ed8", background: "#eff6ff" },
  optionLabel: { display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "#0f172a", fontWeight: 500 },
  optionPrice: { fontSize: 13, fontWeight: 700, color: "#1d4ed8" },
  optionFree: { fontSize: 13, fontWeight: 700, color: "#16a34a" },

  // Sticky summary card
  summaryRow: { display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "8px 0", fontSize: 14, color: "#475569" },
  summaryRowSeat: { fontWeight: 600, color: "#0f172a" },
  summaryDivider: { borderTop: "1px solid #e5e7eb", margin: "8px 0" },
  summaryTotalLabel: { fontSize: 14, fontWeight: 700, color: "#0f172a" },
  summaryTotalValue: { fontSize: 22, fontWeight: 800, color: "#1d4ed8" },
  confirmBtn: { width: "100%", padding: "13px", marginTop: 16, background: "linear-gradient(90deg,#1d4ed8,#0ea5e9)", color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 14px rgba(29,78,216,0.35)", letterSpacing: "0.3px" },
  confirmBtnDisabled: { background: "#cbd5e1", color: "#fff", cursor: "not-allowed", boxShadow: "none" },
  warning: { marginTop: 12, padding: "10px 12px", background: "#fff7ed", border: "1px solid #fdba74", color: "#9a3412", borderRadius: 8, fontSize: 13 },

  // Confirmation page
  confirmPage: { fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#f8fafc", minHeight: "100vh", padding: "48px 24px" },
  confirmShell: { maxWidth: 720, margin: "0 auto", background: "#fff", border: "1px solid #e5e7eb", borderRadius: 16, padding: "36px 32px", boxShadow: "0 4px 24px rgba(0,0,0,0.05)" },
  confirmHeader: { textAlign: "center", marginBottom: 24 },
  confirmCheck: { width: 56, height: 56, margin: "0 auto 12px", borderRadius: "50%", background: "#dcfce7", color: "#166534", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 700 },
  confirmTitle: { fontSize: 24, fontWeight: 800, color: "#0f172a", margin: "0 0 6px" },
  confirmSub: { fontSize: 14, color: "#64748b", margin: 0 },
  refBox: { background: "#f1f5f9", borderRadius: 10, padding: "14px 16px", marginTop: 20, marginBottom: 24, textAlign: "center" },
  refLabel: { fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "1px" },
  refValue: { fontSize: 24, fontWeight: 800, color: "#1d4ed8", letterSpacing: "2px", marginTop: 4, fontFamily: "'SF Mono', monospace" },
  detailGrid: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 },
  detailLabel: { fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.4px", marginBottom: 2 },
  detailValue: { fontSize: 14, color: "#0f172a", fontWeight: 600 },
  homeBtn: { display: "block", width: "100%", textAlign: "center", textDecoration: "none", marginTop: 28, padding: "13px", background: "linear-gradient(90deg,#1d4ed8,#0ea5e9)", color: "#fff", borderRadius: 10, fontSize: 15, fontWeight: 700, boxShadow: "0 4px 14px rgba(29,78,216,0.35)", border: "none", cursor: "pointer" },
};
