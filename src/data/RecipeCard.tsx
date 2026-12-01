import { useState } from "react";
import type { Recipe, Ingredient } from "../types"; 

function formatQuantity(q: number, unit: string): string {
  const countable = ["pz", "pz."].includes(unit.trim().toLowerCase());
  if (countable) {
    const intero = Math.floor(q);
    const decimale = q - intero;
    const arrotondato = decimale >= 0.5 ? intero + 1 : intero;
    return Math.max(1, arrotondato).toString();
  }
  if (Number.isInteger(q)) return q.toString();
  if (q >= 10) return Math.round(q).toString();
  return (Math.round(q * 10) / 10).toString();
}

function isQb(ing: Ingredient): boolean {
  return ing.quantity === null;
}

function formatIngredient(
  ing: Ingredient,
  persone: number,
  personeBase: number
): string {
  if (isQb(ing)) return "q.b.";
  const scalata = (ing.quantity as number) * (persone / personeBase);
  const qty = formatQuantity(scalata, ing.unit);
  return ing.unit ? `${qty} ${ing.unit}` : qty;
}

interface Props {
  recipe: Recipe;
  // Aggiungiamo una prop opzionale per nascondere la lista se non serve
  showIngredients?: boolean; 
}

export default function RecipeCard({ recipe, showIngredients = true }: Props) {
  const [persone, setPersone] = useState(recipe.numberPeople);
  const MIN = 1;
  const MAX = 20;

  return (
    <div
      style={{
        backgroundColor: "var(--card-bg)",
        padding: "20px",
        borderRadius: "8px",
        border: "1px solid var(--card-border)",
        marginBottom: "20px",
        color: "var(--text)",
      }}
    >
      <h3 style={{ marginTop: 0, color: "var(--text-h)" }}>{recipe.title}</h3>
      <p style={{ color: "var(--muted)", marginTop: 0 }}>({recipe.film})</p>

      {/* CONTATORE */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "16px",
          flexWrap: "wrap",
        }}
      >
        <span style={{ color: "var(--text-h)" }}>Persone:</span>
        <button
          onClick={() => setPersone((p) => Math.max(MIN, p - 1))}
          disabled={persone <= MIN}
          style={btnStyle}
          aria-label="Diminuisci persone"
        >
          −
        </button>
        <strong
          style={{
            color: "var(--text-h)",
            minWidth: "2ch",
            textAlign: "center",
          }}
        >
          {persone}
        </strong>
        <button
          onClick={() => setPersone((p) => Math.min(MAX, p + 1))}
          disabled={persone >= MAX}
          style={btnStyle}
          aria-label="Aumenta persone"
        >
          +
        </button>
        <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
          (base per {recipe.numberPeople}{" "}
          {recipe.numberPeople === 1 ? "persona" : "persone"})
        </span>
      </div>

      {/* INGREDIENTI SCALATI */}
      {showIngredients && (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {recipe.ingredients.map((ing, idx) => (
            <li
              key={`${ing.id}-${idx}`}
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "12px",
                color: "var(--text)",
                padding: "6px 0",
                borderBottom: "1px solid var(--card-border)",
              }}
            >
              <span>{ing.name}</span>
              <span
                style={{
                  color: "var(--text-h)",
                  fontWeight: "bold",
                  whiteSpace: "nowrap",
                }}
              >
                {formatIngredient(ing, persone, recipe.numberPeople)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  width: "32px",
  height: "32px",
  borderRadius: "6px",
  border: "1px solid var(--btn-border)",
  backgroundColor: "var(--btn-bg)",
  color: "var(--btn-text)",
  fontSize: "1.1rem",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};