    import floresImg from "./assets/flores.png";
    import "./Garden.css";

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

        <blockquote className="garden__verse">
            {VERSO.map((linea, i) => (
            <p key={i} style={{ animationDelay: `${i * 0.7}s` }}>
                {linea}
            </p>
            ))}
        </blockquote>
        </main>
    );
    }