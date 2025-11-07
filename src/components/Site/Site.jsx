import React from "react";
import "./Site.css";

export default function Site() {
  return (
    <div className="site-container">
      <h1>Bem-vindo ao Site</h1>
      <p>Esta é a página pública do seu site.</p>
      <a href="/login" className="site-link">Ir para Login</a>
    </div>
  );
}
