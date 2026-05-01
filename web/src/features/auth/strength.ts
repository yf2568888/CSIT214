export interface PasswordStrength {
  score: number;
  label: string;
  color: string;
}

const LEVELS: PasswordStrength[] = [
  { score: 0, label: "Too weak", color: "#ef4444" },
  { score: 1, label: "Weak", color: "#f97316" },
  { score: 2, label: "Fair", color: "#eab308" },
  { score: 3, label: "Strong", color: "#22c55e" },
  { score: 4, label: "Very strong", color: "#16a34a" },
];

export function getStrength(pwd: string): PasswordStrength {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  return { ...LEVELS[score], score };
}
