import { useEffect, useRef, useState } from "react";
import "./Verso.css";

export default function Verso({
  lineas,
  porGrupo = 3,
  pausa = 4000,
  fundido = 900,
  esperaInicial = 0,
  alTerminar,
}) {
  const [listo, setListo] = useState(esperaInicial <= 0);
  const [inicio, setInicio] = useState(0);
  const [visible, setVisible] = useState(true);
  const notificadoRef = useRef(false);

  const terminado = listo && inicio >= lineas.length;

  useEffect(() => {
    if (listo || esperaInicial <= 0) {
      setListo(true);
      return;
    }

    const timerIntro = setTimeout(() => {
      setListo(true);
    }, esperaInicial);

    return () => clearTimeout(timerIntro);
  }, [listo, esperaInicial]);

  useEffect(() => {
    if (!listo || terminado) return;

    const ocultar = setTimeout(() => {
      setVisible(false);
    }, pausa);

    const cambiar = setTimeout(() => {
      setInicio((i) => i + porGrupo);
      setVisible(true);
    }, pausa + fundido);

    return () => {
      clearTimeout(ocultar);
      clearTimeout(cambiar);
    };
  }, [listo, inicio, terminado, porGrupo, pausa, fundido]);

  useEffect(() => {
    if (terminado && !notificadoRef.current) {
      notificadoRef.current = true;
      alTerminar?.();
    }
  }, [terminado, alTerminar]);

  if (!listo || terminado) return null;

  return (
    <blockquote
      className={`garden__verse verso ${visible ? "verso--visible" : "verso--oculto"}`}
      style={{ "--fundido": `${fundido}ms` }}
    >
      {lineas.slice(inicio, inicio + porGrupo).map((linea, k) => (
        <p key={`${inicio}-${k}`}>{linea}</p>
      ))}
    </blockquote>
  );
}