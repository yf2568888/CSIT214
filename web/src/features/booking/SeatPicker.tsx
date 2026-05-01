import { OCCUPIED_SEATS, SEAT_COLS, SEAT_ROWS, isExitRowSeat } from "./data";
import { b } from "./styles";

interface Props {
  selected: string | null;
  onSelect: (seat: string) => void;
}

export default function SeatPicker({ selected, onSelect }: Props) {
  return (
    <div style={b.card}>
      <h3 style={b.cardTitle}>Choose your seat</h3>
      <p style={b.cardHint}>Yellow rows are exit rows with extra legroom (extra fee applies). Grey seats are unavailable.</p>

      <div style={b.seatLegend}>
        <div style={b.seatLegendItem}>
          <span style={{ ...b.seatLegendSwatch, background: "#fff", borderColor: "#cbd5e1" }} /> Available
        </div>
        <div style={b.seatLegendItem}>
          <span style={{ ...b.seatLegendSwatch, background: "#fef9c3", borderColor: "#fde047" }} /> Extra legroom (+AUD $25)
        </div>
        <div style={b.seatLegendItem}>
          <span style={{ ...b.seatLegendSwatch, background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)", borderColor: "#1d4ed8" }} /> Selected
        </div>
        <div style={b.seatLegendItem}>
          <span style={{ ...b.seatLegendSwatch, background: "#e2e8f0", borderColor: "#cbd5e1" }} /> Occupied
        </div>
      </div>

      <div style={b.cabin}>
        {SEAT_ROWS.map((row) => (
          <div key={row} style={b.cabinRow}>
            <span style={b.rowLabel}>{row}</span>
            {SEAT_COLS.map((col) => {
              const seatId = `${row}${col}`;
              const occupied = OCCUPIED_SEATS.has(seatId);
              const exit = isExitRowSeat(seatId);
              const isSelected = selected === seatId;

              const seatStyle = {
                ...b.seat,
                ...(occupied
                  ? b.seatOccupied
                  : isSelected
                    ? b.seatSelected
                    : exit
                      ? b.seatExit
                      : b.seatAvailable),
              };

              return (
                <button
                  key={seatId}
                  type="button"
                  disabled={occupied}
                  aria-label={`Seat ${seatId}${occupied ? " (occupied)" : exit ? " (exit row, extra legroom)" : ""}`}
                  onClick={() => onSelect(seatId)}
                  style={seatStyle}
                >
                  {col}
                </button>
              );
            })}
            <span style={b.rowLabel}>{row}</span>
          </div>
        ))}
      </div>

      <p style={b.seatStatusLine}>
        {selected
          ? <>Selected seat: <strong>{selected}</strong>{isExitRowSeat(selected) ? " · exit row, extra legroom (+AUD $25)" : ""}</>
          : "No seat selected yet."}
      </p>
    </div>
  );
}
