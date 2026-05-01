import { useNavigate } from "react-router-dom";
import { FLIGHTS, statusStyle } from "./data";
import SectionHeader from "./SectionHeader";
import { s } from "./styles";

const HEADERS = [
  "Flight",
  "From",
  "To",
  "Departure",
  "Arrival",
  "Duration",
  "Price (AUD)",
  "Seats",
  "Status",
  "",
];

interface Props {
  subTitle: string;
}

export default function ScheduleSection({ subTitle }: Props) {
  const navigate = useNavigate();
  return (
    <section id="schedule-section" style={s.section}>
      <SectionHeader title="Today's Departures" sub={subTitle} />
      <div style={s.tableWrap}>
        <table style={s.table}>
          <thead>
            <tr style={s.thead}>
              {HEADERS.map((h, i) => (
                <th key={i} style={s.th}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {FLIGHTS.map((f, i) => (
              <tr key={f.id} style={{ ...s.tr, background: i % 2 === 0 ? "#fff" : "#f8fafc" }}>
                <td style={{ ...s.td, ...s.tdBold }}>{f.id}</td>
                <td style={s.td}>{f.from}</td>
                <td style={s.td}>{f.to}</td>
                <td style={{ ...s.td, ...s.tdBold }}>{f.dep}</td>
                <td style={s.td}>{f.arr}</td>
                <td style={{ ...s.td, color: "#64748b" }}>{f.duration}</td>
                <td style={{ ...s.td, ...s.tdBold }}>${f.price}</td>
                <td style={s.td}>
                  <span
                    style={{
                      ...s.seatBadge,
                      background: f.seats <= 10 ? "#fef3c7" : "#f0fdf4",
                      color: f.seats <= 10 ? "#92400e" : "#166534",
                    }}
                  >
                    {f.seats} left
                  </span>
                </td>
                <td style={s.td}>
                  <span style={{ ...s.statusBadge, ...statusStyle(f.status) }}>
                    {f.status}
                  </span>
                </td>
                <td style={s.td}>
                  <button
                    type="button"
                    style={s.bookBtn}
                    onClick={() => navigate(`/booking/${f.id}`)}
                  >
                    Book
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
