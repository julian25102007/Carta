import { useEffect, useRef, useState } from "react";
import "./Musica.css";

export default function Musica({ src = "/musica.mp3", volumen = 0.4 }) {
  const audioRef = useRef(null);
  const [sonando, setSonando] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volumen;

    const reproducir = () =>
      audio
        .play()
        .then(() => setSonando(true))
        .catch(() => setSonando(false));

    // Los navegadores (sobre todo en celular) bloquean el autoplay:
    // intentamos al cargar y, si falla, arrancamos con el primer toque.
    reproducir();
    const primerToque = () => {
      if (audio.paused) reproducir();
    };
    document.addEventListener("pointerdown", primerToque, { once: true });

    return () => {
      document.removeEventListener("pointerdown", primerToque);
    };
  }, [volumen]);

  function alternar() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setSonando(true)).catch(() => {});
    } else {
      audio.pause();
      setSonando(false);
    }
  }

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="auto" />
      <button
        type="button"
        className="musica-btn"
        onClick={alternar}
        aria-label={sonando ? "Pausar música" : "Reproducir música"}
        title={sonando ? "Pausar música" : "Reproducir música"}
      >
        {sonando ? "❚❚" : "▶"}
      </button>
    </>
  );
}
