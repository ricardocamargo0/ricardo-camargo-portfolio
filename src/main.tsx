// Ponto de entrada: conecta o documento HTML à aplicação React.
// Também carrega a folha de estilos global antes da renderização.
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

// O React passa a controlar o elemento #root definido em index.html.
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
