import React, { useState, useEffect } from 'react';
import { equipamentoService } from '../services/api';

export default function Equipamentos() {
  const [equipamentos, setEquipamentos] = useState([]);
  const [nome, setNome] = useState('');
  const [setor, setSetor] = useState('');

  useEffect(() => {
    buscarEquipamentos();
  }, []);

  const buscarEquipamentos = async () => {
    try {
      const res = await equipamentoService.listar();
      setEquipamentos(res.data);
    } catch (err) {
      console.error('Erro ao carregar equipamentos', err);
    }
  };

  const salvar = async () => {
    if (!nome || !setor) return alert('Preencha todos os campos!');
    try {
      await equipamentoService.criar({ nome, setor });
      setNome('');
      setSetor('');
      buscarEquipamentos();
    } catch (err) {
      console.error('Erro ao salvar equipamento', err);
    }
  };

  return (
    <div>
      <h2>Equipamentos</h2>

      <div className="card">
        <h3>Cadastrar equipamento</h3>
        <input
          type="text"
          placeholder="Nome do equipamento"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          type="text"
          placeholder="Setor (ex: Extração)"
          value={setor}
          onChange={(e) => setSetor(e.target.value)}
        />
        <button className="btn-primary" onClick={salvar}>Salvar</button>
      </div>

      <h3>Registros</h3>
      {equipamentos.length === 0 && <p className="vazio">Nenhum equipamento registrado.</p>}
      <ul className="lista">
        {equipamentos.map((eq) => (
          <li key={eq.id}>
            <strong>{eq.nome}</strong>
            <span className="tag">— {eq.setor}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
