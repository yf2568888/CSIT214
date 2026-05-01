import type { ChangeEvent } from "react";
import type { PassengerInfo } from "./types";
import { b } from "./styles";

interface Props {
  value: PassengerInfo;
  onChange: (next: PassengerInfo) => void;
}

export default function PassengerForm({ value, onChange }: Props) {
  const update = (key: keyof PassengerInfo) => (e: ChangeEvent<HTMLInputElement>) => {
    onChange({ ...value, [key]: e.target.value });
  };

  return (
    <div style={b.card}>
      <h3 style={b.cardTitle}>Passenger details</h3>
      <p style={b.cardHint}>Please enter the passenger information exactly as it appears on the travel document.</p>

      <div style={b.formGrid}>
        <div style={b.field}>
          <label style={b.fieldLabel}>Full name</label>
          <input
            type="text"
            value={value.fullName}
            onChange={update("fullName")}
            placeholder="Given and family name"
            style={b.fieldInput}
          />
        </div>
        <div style={b.field}>
          <label style={b.fieldLabel}>Passport number</label>
          <input
            type="text"
            value={value.passportNumber}
            onChange={update("passportNumber")}
            placeholder="e.g. PA1234567"
            style={b.fieldInput}
          />
        </div>
        <div style={b.field}>
          <label style={b.fieldLabel}>Contact email</label>
          <input
            type="email"
            value={value.email}
            onChange={update("email")}
            placeholder="you@example.com"
            style={b.fieldInput}
          />
        </div>
      </div>
    </div>
  );
}
