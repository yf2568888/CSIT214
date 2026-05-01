export interface Flight {
  id: string;
  from: string;
  to: string;
  dep: string;
  arr: string;
  duration: string;
  price: number;
  seats: number;
  status: "On Time" | "Delayed" | "Boarding";
}

export interface Promo {
  tag: string;
  title: string;
  sub: string;
  detail: string;
  bg: string;
  accent: string;
}

export interface Destination {
  city: string;
  code: string;
  tagline: string;
  from: string;
  color: string;
}

export const FLIGHTS: Flight[] = [
  { id: "FD101", from: "Sydney (SYD)",    to: "Singapore (SIN)",     dep: "06:30", arr: "11:55",   duration: "8h 25m",  price: 389,  seats: 42, status: "On Time" },
  { id: "FD203", from: "Sydney (SYD)",    to: "Tokyo (NRT)",         dep: "09:15", arr: "18:40",   duration: "9h 25m",  price: 520,  seats: 18, status: "On Time" },
  { id: "FD318", from: "Melbourne (MEL)", to: "Dubai (DXB)",         dep: "11:00", arr: "22:30",   duration: "14h 30m", price: 740,  seats: 5,  status: "Delayed" },
  { id: "FD422", from: "Brisbane (BNE)",  to: "Bali (DPS)",          dep: "13:45", arr: "18:10",   duration: "6h 25m",  price: 275,  seats: 61, status: "On Time" },
  { id: "FD505", from: "Sydney (SYD)",    to: "London (LHR)",        dep: "16:20", arr: "05:05+1", duration: "22h 45m", price: 1250, seats: 9,  status: "On Time" },
  { id: "FD611", from: "Perth (PER)",     to: "Hong Kong (HKG)",     dep: "18:00", arr: "01:30+1", duration: "6h 30m",  price: 460,  seats: 33, status: "On Time" },
  { id: "FD714", from: "Adelaide (ADL)",  to: "Kuala Lumpur (KUL)",  dep: "20:10", arr: "03:25+1", duration: "7h 15m",  price: 310,  seats: 27, status: "Boarding" },
  { id: "FD820", from: "Sydney (SYD)",    to: "Auckland (AKL)",      dep: "22:55", arr: "04:40+1", duration: "3h 45m",  price: 195,  seats: 54, status: "On Time" },
];

export const PROMOS: Promo[] = [
  { tag: "SALE",        title: "Sydney to Bali", sub: "From AUD 275",      detail: "Book by 30 Apr · Travel Jun–Aug", bg: "#0f172a", accent: "#38bdf8" },
  { tag: "NEW ROUTE",   title: "Perth to Seoul", sub: "From AUD 590",      detail: "Launching 1 Jun · Limited seats", bg: "#1e3a8a", accent: "#818cf8" },
  { tag: "MEMBER DEAL", title: "Double Miles",   sub: "All Int'l Flights", detail: "May 1–31 · FlyDream members",     bg: "#164e63", accent: "#34d399" },
];

export const DESTINATIONS: Destination[] = [
  { city: "Singapore", code: "SIN", tagline: "The Garden City",        from: "AUD 389",   color: "#0ea5e9" },
  { city: "Tokyo",     code: "NRT", tagline: "Land of the Rising Sun", from: "AUD 520",   color: "#6366f1" },
  { city: "Bali",      code: "DPS", tagline: "Island of the Gods",     from: "AUD 275",   color: "#10b981" },
  { city: "London",    code: "LHR", tagline: "The Global Capital",     from: "AUD 1,250", color: "#f59e0b" },
];

export interface Feature {
  title: string;
  desc: string;
}

export const FEATURES: Feature[] = [
  { title: "Best Price Guarantee", desc: "We match any lower fare you find within 24 hours of booking." },
  { title: "Flexible Booking",     desc: "Change or cancel your flight up to 2 hours before departure." },
  { title: "In-Flight Dining",     desc: "Curated menus with international and local cuisine options." },
  { title: "Seat Selection",       desc: "Choose your preferred seat during booking at no extra charge." },
  { title: "Loyalty Program",      desc: "Earn FlyMiles on every flight and redeem for free tickets." },
  { title: "24/7 Support",         desc: "Our customer team is available around the clock via chat or phone." },
];

export const NAV_ITEMS: ReadonlyArray<readonly [string, string]> = [
  ["home",     "Home"],
  ["flights",  "Flights"],
  ["bookings", "My Bookings"],
  ["checkin",  "Check-in"],
  ["services", "Services"],
];

export const FOOTER_GROUPS: ReadonlyArray<readonly [string, readonly string[]]> = [
  ["Company", ["About Us", "Careers", "Press", "Sustainability"]],
  ["Support", ["Help Centre", "Contact Us", "Accessibility", "Refunds"]],
  ["Travel",  ["Flight Status", "Baggage", "Travel Insurance", "Visa Guide"]],
  ["Legal",   ["Privacy Policy", "Terms of Service", "Cookie Policy"]],
];

export function statusStyle(status: Flight["status"]): { background: string; color: string } {
  switch (status) {
    case "On Time":  return { background: "#dcfce7", color: "#166534" };
    case "Delayed":  return { background: "#fef3c7", color: "#92400e" };
    case "Boarding": return { background: "#dbeafe", color: "#1e40af" };
  }
}
