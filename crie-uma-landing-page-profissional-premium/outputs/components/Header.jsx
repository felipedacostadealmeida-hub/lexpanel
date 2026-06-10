"use client";

import { useState } from "react";

const navItems = [
  ["Início", "#inicio"],
  ["Problema", "#problema"],
  ["Solução", "#solucao"],
  ["Benefícios", "#beneficios"],
  ["Contato", "#contato"]
];

export default function Header() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Navegação principal">
        <a className="brand" href="#inicio" aria-label="LexPanel - Início" onClick={closeMenu}>
          <img src="/assets/lexpanel-logo.svg" alt="LexPanel" width="650" height="180" />
        </a>

        <div className={`nav-links ${open ? "is-open" : ""}`} id="navLinks">
          {navItems.map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </div>

        <div className="header-actions">
          <a className="btn btn-primary" href="#contato" onClick={closeMenu}>
            Solicitar demonstração
            <span className="arrow" aria-hidden="true">→</span>
          </a>
          <button
            className={`menu-toggle ${open ? "is-open" : ""}`}
            type="button"
            aria-label="Abrir menu"
            aria-expanded={open}
            aria-controls="navLinks"
            onClick={() => setOpen((value) => !value)}
          >
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}
