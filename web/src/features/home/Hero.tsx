import { useState, type FormEvent } from "react";
import { s } from "./styles";

const TODAY = new Date().toISOString().split("T")[0];
const TRIP_TYPES = ["one-way", "return", "multi-city"] as const;
type TripType = (typeof TRIP_TYPES)[number];

interface Props {
  onSearch: (query: SearchQuery) => void;
}

export interface SearchQuery {
  from: string;
  to: string;
  date: string;
  passengers: number;
  tripType: TripType;
}

export default function Hero({ onSearch }: Props) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState(TODAY);
  const [passengers, setPassengers] = useState(1);
  const [tripType, setTripType] = useState<TripType>("one-way");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch({ from, to, date, passengers, tripType });
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <section style={s.hero}>
      <div style={s.heroBg} />
      <div style={s.heroContent}>
        <p style={s.heroSub}>Discover the world with</p>
        <h1 style={s.heroTitle}>FlyDreamAir</h1>
        <p style={s.heroDesc}>
          Book flights to 80+ destinations. Best fares, seamless travel.
        </p>

        <div style={s.searchCard}>
          <div style={s.tripRow}>
            {TRIP_TYPES.map((t) => (
              <label key={t} style={s.tripOption}>
                <input
                  type="radio"
                  name="trip"
                  value={t}
                  checked={tripType === t}
                  onChange={() => setTripType(t)}
                  style={{ marginRight: 6, accentColor: "#1d4ed8" }}
                />
                {t.charAt(0).toUpperCase() + t.slice(1).replace("-", " ")}
              </label>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={s.searchForm}>
            <SearchField
              label="From"
              placeholder="City or airport"
              value={from}
              onChange={setFrom}
            />
            <div style={s.swapCol}>
              <div style={s.swapLine} />
              <button type="button" style={s.swapBtn} onClick={swap} title="Swap">
                ⇄
              </button>
              <div style={s.swapLine} />
            </div>
            <SearchField
              label="To"
              placeholder="City or airport"
              value={to}
              onChange={setTo}
            />
            <SearchField
              label="Departure"
              type="date"
              value={date}
              onChange={setDate}
              min={TODAY}
            />
            <div style={s.searchFieldWrap}>
              <label style={s.searchLabel}>Passengers</label>
              <select
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
                style={s.searchInput}
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} Passenger{n > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" style={s.searchBtn}>
              Search Flights
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

interface SearchFieldProps {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (next: string) => void;
  type?: string;
  min?: string;
}

function SearchField({ label, placeholder, value, onChange, type = "text", min }: SearchFieldProps) {
  return (
    <div style={s.searchFieldWrap}>
      <label style={s.searchLabel}>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        min={min}
        onChange={(e) => onChange(e.target.value)}
        style={s.searchInput}
      />
    </div>
  );
}
