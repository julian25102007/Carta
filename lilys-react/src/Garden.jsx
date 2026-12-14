import floresImg from "./assets/flores.png";
import Musica from "./Musica";
import Verso from "./Verso";
import "./Garden.css";

// Si existe src/letra.local.js (no se sube al repo), usa su VERSO.
// Ese archivo debe exportar: export const VERSO = [ "línea 1", "línea 2", ... ];
const locales = import.meta.glob("./letra.local.js", { eager: true });
const VERSO_EJEMPLO = [
  "Entre las flores que cuelgan del verano",
  "guardo una canción que todavía no termina.",
  "Cada pétalo tiembla un poco con el viento,",
  "y el silencio del centro se llena de ti.",
  "Entre las flores que cuelgan del verano",
  "guardo una canción que todavía no termina.",
];
const VERSO = Object.values(locales)[0]?.VERSO ?? VERSO_EJEMPLO;

export default function Garden() {
  return (
    <main className="garden">
      <img
        className="garden__img"
        src={floresImg}
        alt=""
        aria-hidden="true"
      />

      <Verso lineas={VERSO} porGrupo={3} pausa={4000} fundido={900} />

      <Musica src="/musica.mp3" volumen={0.4} />
    </main>
  );
}
