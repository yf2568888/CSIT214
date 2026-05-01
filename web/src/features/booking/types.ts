import type { Flight } from "../home/data";

export interface PassengerInfo {
  fullName: string;
  passportNumber: string;
  email: string;
}

export interface AddOnSelection {
  meal: string | null;
  drinks: string[];
}

export interface BookingDraft {
  flight: Flight;
  passenger: PassengerInfo;
  seat: string | null;
  addOns: AddOnSelection;
  total: number;
}

export interface ConfirmedBooking extends BookingDraft {
  reference: string;
}
