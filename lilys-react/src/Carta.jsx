import "./Carta.css";

// Escribe aquí el texto de tu carta, un párrafo por elemento.
const TEXTO = [
  "Escribe aquí tu carta.",
  "Cada párrafo es un elemento de esta lista.",
];

export default function Carta({ onVolver }) {
  return (
    <main className="carta">
      <article className="carta__hoja">
        {TEXTO.map((parrafo, i) => (
          <p key={i}>{parrafo}</p>
        ))}
      </article>
      <button type="button" className="carta__volver" onClick={onVolver}>
        Volver
      </button>
    </main>
  );
}
