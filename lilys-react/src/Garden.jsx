    import { useState } from "react";
    import floresImg from "./assets/flores.png";
    import Musica from "./Musica";
    import Verso from "./Verso";
    import "./Garden.css";

    // Si existe src/letra.local.js (no se sube al repo), usa su VERSO.
    // Ese archivo debe exportar: export const VERSO = [ "línea 1", "línea 2", ... ];
    const locales = import.meta.glob("./letra.local.js", { eager: true });

    const TITULO_ES = "No Puedo Evitar Enamorarme";
    const TITULO_EN = "Can't Help Falling In Love";

    const VERSO_EJEMPLO = [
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

    export default function Garden({ onLeer }) {
    const [terminado, setTerminado] = useState(false);

    return (
        <main className="garden">
        <img
            className="garden__img"
            src={floresImg}
            alt=""
            aria-hidden="true"
        />

        {!terminado && (
            <header className="garden__header">
            <h1 className="garden__title">{TITULO_ES}</h1>
            <p className="garden__subtitle">{TITULO_EN}</p>
            </header>
        )}

        <Verso
            lineas={VERSO}
            porGrupo={2}
            esperaInicial={14500}
            pausa={5200}
            fundido={700}
            alTerminar={() => setTerminado(true)}
        />

        {terminado && (
            <button
            type="button"
            className="garden__btn-carta"
            onClick={onLeer}
            >
            Leer carta
            </button>
        )}

        <Musica src="/musica.mp3" volumen={0.4} />
        </main>
    );
    }