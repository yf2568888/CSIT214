import { useLocation, useNavigate } from "react-router-dom";
import { DRINK_OPTIONS, MEAL_OPTIONS } from "../features/booking/data";
import type { ConfirmedBooking } from "../features/booking/types";
import { b } from "../features/booking/styles";

export default function ConfirmationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const booking = location.state as ConfirmedBooking | null;

  if (!booking) {
    return (
      <div style={b.confirmPage}>
        <div style={b.confirmShell}>
          <h2 style={b.confirmTitle}>No booking to confirm.</h2>
          <p style={b.confirmSub}>Please start a new booking from the home page.</p>
          <button type="button" style={b.homeBtn} onClick={() => navigate("/home")}>
            Back to home
          </button>
        </div>
      </div>
    );
  }

  const meal = MEAL_OPTIONS.find((m) => m.id === booking.addOns.meal);
  const drinks = DRINK_OPTIONS.filter((d) => booking.addOns.drinks.includes(d.id));

  return (
    <div style={b.confirmPage}>
      <div style={b.confirmShell}>
        <div style={b.confirmHeader}>
          <div style={b.confirmCheck}>✓</div>
          <h1 style={b.confirmTitle}>Booking confirmed</h1>
          <p style={b.confirmSub}>
            Your seat has been reserved. A copy of the itinerary has been queued for {booking.passenger.email}.
          </p>
        </div>

        <div style={b.refBox}>
          <div style={b.refLabel}>Booking reference</div>
          <div style={b.refValue}>{booking.reference}</div>
        </div>

        <div style={b.detailGrid}>
          <Detail label="Passenger" value={booking.passenger.fullName} />
          <Detail label="Flight" value={booking.flight.id} />
          <Detail label="Route" value={`${booking.flight.from} → ${booking.flight.to}`} />
          <Detail label="Departure" value={booking.flight.dep} />
          <Detail label="Arrival" value={booking.flight.arr} />
          <Detail label="Seat" value={booking.seat ?? "—"} />
          <Detail label="Meal" value={meal?.label ?? "Not selected"} />
          <Detail label="Drinks" value={drinks.length ? drinks.map((d) => d.label).join(", ") : "Not selected"} />
        </div>

        <div style={{ ...b.refBox, marginTop: 24 }}>
          <div style={b.refLabel}>Total charged</div>
          <div style={b.refValue}>AUD ${booking.total}</div>
        </div>

        <button type="button" style={b.homeBtn} onClick={() => navigate("/home")}>
          Back to home
        </button>
      </div>
    </div>
  );
}

interface DetailProps {
  label: string;
  value: string;
}

function Detail({ label, value }: DetailProps) {
  return (
    <div>
      <div style={b.detailLabel}>{label}</div>
      <div style={b.detailValue}>{value}</div>
    </div>
  );
}
