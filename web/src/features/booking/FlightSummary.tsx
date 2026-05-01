import type { Flight } from "../home/data";
import { b } from "./styles";

interface Props {
  flight: Flight;
}

export default function FlightSummary({ flight }: Props) {
  const [fromCity, fromCode] = splitCity(flight.from);
  const [toCity, toCode] = splitCity(flight.to);

  return (
    <div style={b.card}>
      <div style={b.flightTopRow}>
        <span style={b.flightId}>{flight.id}</span>
        <span style={b.flightStatus}>{flight.status}</span>
      </div>

      <div style={b.flightRoute}>
        <div style={b.flightCity}>
          <span style={b.flightTime}>{flight.dep}</span>
          <span style={b.flightAirport}>{fromCity} ({fromCode})</span>
        </div>
        <span style={b.flightArrow}>→</span>
        <div style={b.flightCity}>
          <span style={b.flightTime}>{flight.arr}</span>
          <span style={b.flightAirport}>{toCity} ({toCode})</span>
        </div>
      </div>

      <div style={b.flightMeta}>
        <span><strong>Duration:</strong> {flight.duration}</span>
        <span><strong>Base fare:</strong> AUD ${flight.price}</span>
        <span><strong>Seats left:</strong> {flight.seats}</span>
      </div>
    </div>
  );
}

function splitCity(label: string): [string, string] {
  const m = label.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (!m) return [label, ""];
  return [m[1], m[2]];
}
