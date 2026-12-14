import floresImg from "./assets/flores.png";
import "./Carta.css";

const PARRAFOS = [
  "Quiero escribirte esto con calma porque es importante para mí. Somos mejores amigos desde hace tiempo, y todas las anécdotas que hemos compartido me han hecho valorar cada momento contigo.",
  "Hubo un tiempo en el que te pedí que me ayudaras a intentar conquistar a personas equivocadas, y mientras tanto no me daba cuenta de lo que tenía enfrente. Ahora lo entiendo, y creo que cometí un error.",
  "Me gustaría invitarte a salir, no como amigos de siempre, sino para conocernos mejor actualmente en este tiempo. No sé algunas cosas que no te agraden o que te gusten, pero eso quiero conocer.",
  "No te quiero presionar ni nada por el estilo; sé que tienes tu trabajo y tus estudios, pero quiero que sientas que no estás sola y que puedes contar conmigo.",
  "Ten un lindo día o noche.",
];

export default function Carta({ onVolver }) {
  return (
    <main className="carta">
      <img
        className="carta__bg-flores"
        src={floresImg}
        alt=""
        aria-hidden="true"
      />

      <article className="carta__hoja">
        <div className="carta__encabezado">
          <h1 className="carta__titulo">Feliz día de los tulipanes</h1>
          <span className="carta__flor" aria-hidden="true">
            🌷
          </span>
        </div>

        <div className="carta__cuerpo">
          {PARRAFOS.map((parrafo, i) => (
            <p key={i}>{parrafo}</p>
          ))}
        </div>

        <footer className="carta__firma">
          <span>Att.</span>
          <strong>Julian</strong>
          <span aria-hidden="true">🌷</span>
        </footer>
      </article>

      <button type="button" className="carta__volver" onClick={onVolver}>
        Volver
      </button>
    </main>
  );
}