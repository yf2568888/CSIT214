import { DRINK_OPTIONS, MEAL_OPTIONS } from "./data";
import type { AddOnSelection } from "./types";
import { b } from "./styles";

interface Props {
  value: AddOnSelection;
  onChange: (next: AddOnSelection) => void;
}

export default function AddOnsPicker({ value, onChange }: Props) {
  const setMeal = (mealId: string) => onChange({ ...value, meal: value.meal === mealId ? null : mealId });
  const toggleDrink = (drinkId: string) => {
    const has = value.drinks.includes(drinkId);
    onChange({
      ...value,
      drinks: has ? value.drinks.filter((d) => d !== drinkId) : [...value.drinks, drinkId],
    });
  };

  return (
    <div style={b.card}>
      <h3 style={b.cardTitle}>In-flight food and drinks</h3>
      <p style={b.cardHint}>Select one meal (single choice) and any drinks you would like (multiple).</p>

      <div style={{ ...b.optionGroup, marginBottom: 18 }}>
        <span style={{ ...b.fieldLabel, marginBottom: 4 }}>Meal</span>
        {MEAL_OPTIONS.map((m) => {
          const active = value.meal === m.id;
          return (
            <label key={m.id} style={{ ...b.optionRow, ...(active ? b.optionRowActive : {}) }}>
              <span style={b.optionLabel}>
                <input
                  type="radio"
                  name="meal"
                  checked={active}
                  onChange={() => setMeal(m.id)}
                  style={{ accentColor: "#1d4ed8" }}
                />
                {m.label}
              </span>
              <span style={m.price === 0 ? b.optionFree : b.optionPrice}>
                {m.price === 0 ? "Included" : `+AUD $${m.price}`}
              </span>
            </label>
          );
        })}
      </div>

      <div style={b.optionGroup}>
        <span style={{ ...b.fieldLabel, marginBottom: 4 }}>Drinks</span>
        {DRINK_OPTIONS.map((d) => {
          const active = value.drinks.includes(d.id);
          return (
            <label key={d.id} style={{ ...b.optionRow, ...(active ? b.optionRowActive : {}) }}>
              <span style={b.optionLabel}>
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => toggleDrink(d.id)}
                  style={{ accentColor: "#1d4ed8" }}
                />
                {d.label}
              </span>
              <span style={d.price === 0 ? b.optionFree : b.optionPrice}>
                {d.price === 0 ? "Included" : `+AUD $${d.price}`}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
