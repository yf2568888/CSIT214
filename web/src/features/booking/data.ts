export const SEAT_ROWS = ["A", "B", "C", "D", "E", "F"] as const;
export const SEAT_COLS = Array.from({ length: 10 }, (_, i) => i + 1);

export const OCCUPIED_SEATS: ReadonlySet<string> = new Set([
  "A1", "B1", "C2", "D3", "F3",
  "A5", "E5", "B6", "C7", "D7",
  "A8", "F8", "B9", "C10",
]);

export const EXIT_ROW_COLS: ReadonlySet<number> = new Set([4, 7]);

export interface MealOption {
  id: string;
  label: string;
  price: number;
}

export const MEAL_OPTIONS: MealOption[] = [
  { id: "standard",   label: "Standard meal",   price: 0 },
  { id: "vegetarian", label: "Vegetarian meal", price: 8 },
  { id: "premium",    label: "Premium meal",    price: 22 },
];

export interface DrinkOption {
  id: string;
  label: string;
  price: number;
}

export const DRINK_OPTIONS: DrinkOption[] = [
  { id: "coffee", label: "Coffee or Tea",   price: 0 },
  { id: "soft",   label: "Soft drink",      price: 4 },
  { id: "wine",   label: "Glass of wine",   price: 12 },
];

export function isExitRowSeat(seat: string): boolean {
  const col = Number.parseInt(seat.slice(1), 10);
  return EXIT_ROW_COLS.has(col);
}

export function seatExtraFee(seat: string | null): number {
  if (!seat) return 0;
  return isExitRowSeat(seat) ? 25 : 0;
}

export function generateBookingReference(): string {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `FD${out}`;
}
