import type { Flight } from "../home/data";
import { DRINK_OPTIONS, MEAL_OPTIONS, seatExtraFee } from "./data";
import type { AddOnSelection } from "./types";
import { b } from "./styles";

interface Props {
  flight: Flight;
  seat: string | null;
  addOns: AddOnSelection;
  canConfirm: boolean;
  blockingReason: string | null;
  total: number;
  onConfirm: () => void;
}

export default function OrderSummary({
  flight,
  seat,
  addOns,
  canConfirm,
  blockingReason,
  total,
  onConfirm,
}: Props) {
  const meal = MEAL_OPTIONS.find((m) => m.id === addOns.meal) ?? null;
  const drinks = DRINK_OPTIONS.filter((d) => addOns.drinks.includes(d.id));
  const seatFee = seatExtraFee(seat);

  return (
    <div style={b.card}>
      <h3 style={b.cardTitle}>Order summary</h3>
      <p style={b.cardHint}>Review the charges before you confirm.</p>

      <div style={b.summaryRow}>
        <span>Base fare ({flight.id})</span>
        <span>AUD ${flight.price}</span>
      </div>

      {seat && (
        <div style={b.summaryRow}>
          <span style={b.summaryRowSeat}>Seat {seat}</span>
          <span>{seatFee === 0 ? "Included" : `AUD $${seatFee}`}</span>
        </div>
      )}

      {meal && (
        <div style={b.summaryRow}>
          <span>{meal.label}</span>
          <span>{meal.price === 0 ? "Included" : `AUD $${meal.price}`}</span>
        </div>
      )}

      {drinks.map((d) => (
        <div key={d.id} style={b.summaryRow}>
          <span>{d.label}</span>
          <span>{d.price === 0 ? "Included" : `AUD $${d.price}`}</span>
        </div>
      ))}

      <div style={b.summaryDivider} />

      <div style={b.summaryRow}>
        <span style={b.summaryTotalLabel}>Total</span>
        <span style={b.summaryTotalValue}>AUD ${total}</span>
      </div>

      <button
        type="button"
        style={canConfirm ? b.confirmBtn : { ...b.confirmBtn, ...b.confirmBtnDisabled }}
        onClick={onConfirm}
        disabled={!canConfirm}
      >
        Confirm booking
      </button>

      {!canConfirm && blockingReason && (
        <div style={b.warning}>{blockingReason}</div>
      )}
    </div>
  );
}
