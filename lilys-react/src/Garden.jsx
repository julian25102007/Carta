import floresImg from "./assets/flores.png";
import Musica from "./Musica";
import Verso from "./Verso";
import "./Garden.css";

// Agrega aquí tus líneas (6 o más para que el ciclo se vea completo).
const VERSO = [
  "Entre las flores que cuelgan del verano",
  "guardo una canción que todavía no termina.",
  "Cada pétalo tiembla un poco con el viento,",
  "y el silencio del centro se llena de ti.",
];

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
