import React, { useState, useEffect } from 'react';
import { cidadeService } from '../services/api';

export default function Cidades() {
  const [cidades, setCidades] = useState([]);
  const [nome, setNome] = useState('');

  useEffect(() => {
    buscarCidades();
  }, []);

  const buscarCidades = async () => {
    try {
      const res = await cidadeService.listar();
      setCidades(res.data);
    } catch (err) {
      console.error('Erro ao carregar cidades', err);
    }
  };

  const salvar = async () => {
    if (!nome) return alert('Informe o nome da cidade!');
    try {
      await cidadeService.criar({ nome });
      setNome('');
      buscarCidades();
    } catch (err) {
      console.error('Erro ao salvar cidade', err);
    }
  };

  return (
    <div>
      <h2>Cidades</h2>

      <div className="card">
        <h3>Cadastrar cidade</h3>
        <input
          type="text"
          placeholder="Nome da cidade"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <button className="btn-primary" onClick={salvar}>Salvar</button>
      </div>

      <h3>Registros</h3>
      {cidades.length === 0 && <p className="vazio">Nenhuma cidade registrada.</p>}
      <ul className="lista">
        {cidades.map((c) => (
          <li key={c.id}>
            <strong>{c.nome}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
