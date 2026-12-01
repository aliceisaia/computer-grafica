import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import { formatDuration, recipes } from "./recipes";
import NotFound from "./NotFound";
import type { Ingredient } from "./types";

// --- FUNZIONI PER CALCOLARE E FORMATTARE LE QUANTITÀ ---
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

function formatIngredient(ing: Ingredient, persone: number, personeBase: number): string {
  if (ing.quantity === null) return "q.b.";
  const scalata = ing.quantity * (persone / personeBase);
  const qty = formatQuantity(scalata, ing.unit);
  return ing.unit ? `${qty} ${ing.unit} ${ing.name}` : `${qty} ${ing.name}`;
}

function Ricetta() {
  const { slug } = useParams();
  const recipe = recipes.find((r) => r.slug === slug);

  const [persone, setPersone] = useState(recipe?.numberPeople || 1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!recipe) return <NotFound />;

  return (
    <div className="page recipe">
      <p>
        <Link to="/">← Tutte le ricette</Link>
      </p>

      <div className="recipe__top">
        <img src={`/${recipe.image}`} alt={recipe.title} width={480} height={320} />
        <div>
          <h1>{recipe.title}</h1>
          <p className="recipe__meta">
            {recipe.film} · {formatDuration(recipe.totalTimeMinutes)} ·{" "}
            {recipe.difficulty} · {recipe.numberPeople} persone
          </p>
          <p>{recipe.description}</p>
        </div>
      </div>

      {/* ========================================= */}
      {/* SEZIONE INGREDIENTI (RACCHIUSA IN UN BOX) */}
      {/* ========================================= */}
      <div
        style={{
          marginTop: "40px",                 // <-- SPAZIO SOPRA RISPETTO ALLA FOTO
          border: "1px solid #888888",       // <-- BORDO GRIGIO VISIBILE OVUNQUE
          borderRadius: "12px",              // Angoli arrotondati
          padding: "24px",                   // Spazio interno
          marginBottom: "40px",              // Spazio sotto il box
          width: "100%",                     // Forza la larghezza
          boxSizing: "border-box",           // Assicura che il padding non sballi la larghezza
          textAlign: "left",
        }}
      >
        <h2 style={{ marginTop: 0, marginBottom: "24px", textAlign: "left", color: "var(--text-h)" }}>Ingredienti</h2>

        {/* CONTATORE PERSONE */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "24px",
            flexWrap: "wrap",
            color: "var(--text)",
          }}
        >
          <span>Persone:</span>
          <button
            onClick={() => setPersone((p) => Math.max(1, p - 1))}
            disabled={persone <= 1}
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "6px",
              border: "1px solid var(--border)",
              backgroundColor: "var(--bg)",
              color: "var(--text-h)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            −
          </button>
          <strong style={{ minWidth: "2ch", textAlign: "center", color: "var(--text-h)" }}>
            {persone}
          </strong>
          <button
            onClick={() => setPersone((p) => Math.min(20, p + 1))}
            disabled={persone >= 20}
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "6px",
              border: "1px solid var(--border)",
              backgroundColor: "var(--bg)",
              color: "var(--text-h)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            +
          </button>
          <span style={{ color: "var(--text)", fontSize: "0.9rem", opacity: 0.8 }}>
            (base per {recipe.numberPeople} {recipe.numberPeople === 1 ? "persona" : "persone"})
          </span>
        </div>

        {/* LISTA INGREDIENTI SCALATI */}
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {recipe.ingredients.map((i, idx) => (
            <li
              key={`${i.id}-${idx}`}
              style={{
                display: "flex",
                justifyContent: "space-between", // Mette il nome a sinistra e la quantità a destra
                alignItems: "center",
                padding: "12px 0",
                borderBottom: idx < recipe.ingredients.length - 1 ? "1px solid var(--border)" : "none",
                color: "var(--text)",
              }}
            >
              <span>{i.name}</span>
              <strong style={{ whiteSpace: "nowrap", paddingLeft: "16px", color: "var(--text-h)" }}>
                {formatIngredient(i, persone, recipe.numberPeople).replace(i.name, "").trim()}
              </strong>
            </li>
          ))}
        </ul>
      </div>

      {/* ========================================= */}
      {/* LINEA DI SEPARAZIONE                      */}
      {/* ========================================= */}
      <hr style={{ border: "none", borderTop: "2px dashed var(--border)", margin: "40px 0" }} />

      {/* ========================================= */}
      {/* SEZIONE PREPARAZIONE                      */}
      {/* ========================================= */}
      <div style={{ textAlign: "left" }}>
        <h2 style={{ marginTop: 0, textAlign: "left", color: "var(--text-h)" }}>Preparazione</h2>
        <ol style={{ paddingLeft: "24px", margin: 0, color: "var(--text)" }}>
          {recipe.steps.map((step) => (
            <li
              key={step.id}
              style={{
                marginBottom: "32px",
                lineHeight: "1.6",
                fontSize: "1.1rem",
                paddingLeft: "8px",
              }}
            >
              {step.text}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default Ricetta;