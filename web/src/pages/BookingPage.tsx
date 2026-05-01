import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../features/home/Navbar";
import { FLIGHTS } from "../features/home/data";
import AddOnsPicker from "../features/booking/AddOnsPicker";
import FlightSummary from "../features/booking/FlightSummary";
import OrderSummary from "../features/booking/OrderSummary";
import PassengerForm from "../features/booking/PassengerForm";
import SeatPicker from "../features/booking/SeatPicker";
import {
  DRINK_OPTIONS,
  MEAL_OPTIONS,
  generateBookingReference,
  seatExtraFee,
} from "../features/booking/data";
import type { AddOnSelection, ConfirmedBooking, PassengerInfo } from "../features/booking/types";
import { b } from "../features/booking/styles";
import { clearUser, loadUser } from "../types/auth";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function BookingPage() {
  const navigate = useNavigate();
  const { flightId } = useParams<{ flightId: string }>();
  const flight = FLIGHTS.find((f) => f.id === flightId);

  const [user] = useState(() => loadUser()?.account ?? "Guest");
  const [passenger, setPassenger] = useState<PassengerInfo>({
    fullName: "",
    passportNumber: "",
    email: "",
  });
  const [seat, setSeat] = useState<string | null>(null);
  const [addOns, setAddOns] = useState<AddOnSelection>({ meal: null, drinks: [] });

  const total = useMemo(() => {
    if (!flight) return 0;
    const mealPrice = MEAL_OPTIONS.find((m) => m.id === addOns.meal)?.price ?? 0;
    const drinksPrice = addOns.drinks
      .map((id) => DRINK_OPTIONS.find((d) => d.id === id)?.price ?? 0)
      .reduce((a, c) => a + c, 0);
    return flight.price + seatExtraFee(seat) + mealPrice + drinksPrice;
  }, [flight, seat, addOns]);

  if (!flight) {
    return (
      <div style={b.page}>
        <Navbar user={user} onSignOut={() => { clearUser(); navigate("/"); }} />
        <div style={{ padding: 48, textAlign: "center" }}>
          <h2>Flight {flightId} not found.</h2>
          <button type="button" onClick={() => navigate("/home")} style={b.confirmBtn}>
            Back to flights
          </button>
        </div>
      </div>
    );
  }

  const blocking = validate(passenger, seat);

  const handleConfirm = () => {
    if (blocking) return;
    const confirmed: ConfirmedBooking = {
      flight,
      passenger,
      seat,
      addOns,
      total,
      reference: generateBookingReference(),
    };
    navigate(`/booking/${flight.id}/confirmation`, { state: confirmed });
  };

  const handleSignOut = () => {
    clearUser();
    navigate("/");
  };

  return (
    <div style={b.page}>
      <Navbar user={user} onSignOut={handleSignOut} />
      <div style={b.shell}>
        <div style={b.shellMain}>
          <FlightSummary flight={flight} />
          <PassengerForm value={passenger} onChange={setPassenger} />
          <SeatPicker selected={seat} onSelect={setSeat} />
          <AddOnsPicker value={addOns} onChange={setAddOns} />
        </div>
        <div style={b.shellSide}>
          <OrderSummary
            flight={flight}
            seat={seat}
            addOns={addOns}
            canConfirm={!blocking}
            blockingReason={blocking}
            total={total}
            onConfirm={handleConfirm}
          />
        </div>
      </div>
    </div>
  );
}

function validate(passenger: PassengerInfo, seat: string | null): string | null {
  if (!passenger.fullName.trim()) return "Please enter the passenger's full name.";
  if (!passenger.passportNumber.trim()) return "Please enter the passport number.";
  if (!EMAIL_PATTERN.test(passenger.email)) return "Please enter a valid email address.";
  if (!seat) return "Please choose a seat from the cabin map.";
  return null;
}
