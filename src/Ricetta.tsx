import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { formatDuration, recipes } from "./recipes";
import NotFound from "./NotFound";
import type { Ingredient } from "./types";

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

function formatIngredient(
  ingredient: Ingredient,
  persone: number,
  personeBase: number,
): string {
  if (ingredient.quantity === null) return "q.b.";
  const quantity = ingredient.quantity * (persone / personeBase);
  const formattedQuantity = formatQuantity(quantity, ingredient.unit);
  return ingredient.unit
    ? `${formattedQuantity} ${ingredient.unit}`
    : formattedQuantity;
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
    <div
      className="recipe-page"
      style={{
        backgroundColor: recipe.coloreSfondo ?? "#FFF8E7",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="page recipe">
        <p>
          <Link to="/">← Tutte le ricette</Link>
        </p>

        <div className="recipe__top">
          {recipe.video ? (
          <video
            src={`/${recipe.video}`}
            poster={`/${recipe.image}`}
            width={480}
            height={320}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <img src={`/${recipe.image}`} alt={recipe.title} width={480} height={320} />
        )}
          <div>
            <h1>{recipe.title}</h1>
            <p className="recipe__meta">
              {recipe.film} · {formatDuration(recipe.totalTimeMinutes)} ·{" "}
              {recipe.difficulty} · {recipe.numberPeople} persone
            </p>
            <p>{recipe.description}</p>
          </div>
        </div>

        <div
          style={{
            marginTop: "40px",
            border: "1px solid #888888",
            borderRadius: "12px",
            padding: "24px",
            marginBottom: "40px",
            width: "100%",
            boxSizing: "border-box",
            textAlign: "left",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              marginBottom: "24px",
              textAlign: "left",
              color: "var(--text-h)",
            }}
          >
            Ingredienti
          </h2>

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
            <strong
              style={{ minWidth: "2ch", textAlign: "center", color: "var(--text-h)" }}
            >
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
              (base per {recipe.numberPeople}{" "}
              {recipe.numberPeople === 1 ? "persona" : "persone"})
            </span>
          </div>

          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {recipe.ingredients.map((ingredient, index) => (
              <li
                key={`${ingredient.id}-${index}`}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 0",
                  borderBottom:
                    index < recipe.ingredients.length - 1
                      ? "1px solid var(--border)"
                      : "none",
                  color: "var(--text)",
                }}
              >
                <span>{ingredient.name}</span>
                <strong
                  style={{
                    whiteSpace: "nowrap",
                    paddingLeft: "16px",
                    color: "var(--text-h)",
                  }}
                >
                  {formatIngredient(ingredient, persone, recipe.numberPeople)}
                </strong>
              </li>
            ))}
          </ul>
        </div>

        <hr
          style={{
            border: "none",
            borderTop: "2px dashed var(--border)",
            margin: "40px 0",
          }}
        />

        <div style={{ textAlign: "left" }}>
          <h2 style={{ marginTop: 0, textAlign: "left", color: "var(--text-h)" }}>
            Preparazione
          </h2>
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
    </div>
  );
}

export default Ricetta;
