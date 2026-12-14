import { useState } from "react";
import Garden from "./Garden";
import Carta from "./Carta";

export default function App() {
  const [vista, setVista] = useState("jardin");

  return vista === "jardin" ? (
    <Garden onLeer={() => setVista("carta")} />
  ) : (
    <Carta onVolver={() => setVista("jardin")} />
  );
}
