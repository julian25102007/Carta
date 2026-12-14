    import floresImg from "./assets/flores.png";
<<<<<<< HEAD
    import "./Garden.css";

    const VERSOS = [
    ["No Puedo Evitar Enamorarme", "Can't Help Falling In Love"],
    ["Los sabios dicen", "Wise men say"],
    ["Que solo los tontos se precipitan", "Only fools rush in"],
    ["Pero no puedo evitar", "But I can't help"],
    ["Enamorarme de ti", "Falling in love with you"],
    ["Si me quedara", "Shall I stay?"],
    ["¿Sería un pecado?", "Would it be a sin"],
    ["Si no puedo evitar", "If I can't help"],
    ["Enamorarme de ti", "Falling in love with you?"],
    ];
=======
    import Musica from "./Musica";
    import Verso from "./Verso";
    import "./Garden.css";

    // Si existe src/letra.local.js (no se sube al repo), usa su VERSO.
    // Ese archivo debe exportar: export const VERSO = [ "línea 1", "línea 2", ... ];
    const locales = import.meta.glob("./letra.local.js", { eager: true });
    const VERSO_EJEMPLO = [
    "No Puedo Evitar Enamorarme",
    "Can't Help Falling In Love",
    "Los sabios dicen",
    "Wise men say",
    "Que solo los tontos se precipitan",
    "Only fools rush in",
    "Pero no puedo evitar",
    "But I can't help",
    "Enamorarme de ti",
    "Falling in love with you",
    "Si me quedara",
    "Shall I stay?",
    "¿Sería un pecado?",
    "Would it be a sin",
    "Si no puedo evitar",
    "If I can't help",
    "Enamorarme de ti",
    "Falling in love with you?",
    ];
    const VERSO = Object.values(locales)[0]?.VERSO ?? VERSO_EJEMPLO;
>>>>>>> feature/musica-fondo

    export default function Garden() {
    return (
        <main className="garden">
        <img
            className="garden__img"
            src={floresImg}
            alt=""
            aria-hidden="true"
        />

<<<<<<< HEAD
        <blockquote className="garden__verse">
            {VERSOS.map(([es, en], i) => (
            <div
                key={i}
                className="garden__pair"
                style={{ animationDelay: `${i * 0.9}s` }}
            >
                <p className="garden__es">{es}</p>
                <p className="garden__en">{en}</p>
            </div>
            ))}
        </blockquote>
=======
        <Verso lineas={VERSO} porGrupo={3} pausa={4000} fundido={900} />

        <Musica src="/musica.mp3" volumen={0.4} />
>>>>>>> feature/musica-fondo
        </main>
    );
    }