    import floresImg from "./assets/flores.png";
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
        </main>
    );
    }