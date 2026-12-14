import { useEffect, useState } from "react";
import "./Verso.css";

// Muestra `porGrupo` líneas a la vez: se desvanecen, cambian al siguiente grupo y reaparecen.
export default function Verso({ lineas, porGrupo = 3, pausa = 4000, fundido = 900 }) {
  const [inicio, setInicio] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (lineas.length === 0) return;
    const ocultar = setTimeout(() => setVisible(false), pausa);
    const cambiar = setTimeout(() => {
      setInicio((i) => (i + porGrupo) % lineas.length);
      setVisible(true);
    }, pausa + fundido);
    return () => {
      clearTimeout(ocultar);
      clearTimeout(cambiar);
    };
  }, [inicio, lineas.length, porGrupo, pausa, fundido]);

  const grupo = Array.from(
    { length: Math.min(porGrupo, lineas.length) },
    (_, k) => lineas[(inicio + k) % lineas.length]
  );

  return (
    <blockquote
      className={`garden__verse verso ${visible ? "verso--visible" : "verso--oculto"}`}
      style={{ "--fundido": `${fundido}ms` }}
    >
      {grupo.map((linea, k) => (
        <p key={k}>{linea}</p>
      ))}
    </blockquote>
  );
}
