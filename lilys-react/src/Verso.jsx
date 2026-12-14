import { useEffect, useState } from "react";
import "./Verso.css";

export default function Verso({
  lineas,
  porGrupo = 3,
  pausa = 4000,
  fundido = 900,
  alTerminar,
}) {
  const [inicio, setInicio] = useState(0);
  const [visible, setVisible] = useState(true);
  const terminado = inicio >= lineas.length;

  useEffect(() => {
    if (terminado) return;
    const ocultar = setTimeout(() => setVisible(false), pausa);
    const cambiar = setTimeout(() => {
      setInicio((i) => i + porGrupo);
      setVisible(true);
    }, pausa + fundido);
    return () => {
      clearTimeout(ocultar);
      clearTimeout(cambiar);
    };
  }, [inicio, terminado, porGrupo, pausa, fundido]);

  useEffect(() => {
    if (terminado) alTerminar?.();
  }, [terminado]);

  if (terminado) return null;

  return (
    <blockquote
      className={`garden__verse verso ${visible ? "verso--visible" : "verso--oculto"}`}
      style={{ "--fundido": `${fundido}ms` }}
    >
      {lineas.slice(inicio, inicio + porGrupo).map((linea, k) => (
        <p key={k}>{linea}</p>
      ))}
    </blockquote>
  );
}
