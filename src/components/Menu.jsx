import React from 'react';

export default function Menu({ setPagina, paginaAtual }) {
  const paginas = [
    { id: 'inicio', label: 'Início' },
    { id: 'equipamentos', label: 'Equipamentos' },
    { id: 'cidades', label: 'Cidades' },
    { id: 'funcionarios', label: 'Funcionários' },
    { id: 'servicos', label: 'Serviços' },
  ];

  return (
    <nav className="navbar">
      {paginas.map((p) => (
        <button
          key={p.id}
          onClick={() => setPagina(p.id)}
          className={paginaAtual === p.id ? 'active' : ''}
        >
          {p.label}
        </button>
      ))}
    </nav>
  );
}
