import React, { useState, useEffect } from 'react';
import { funcionarioService } from '../services/api';

export default function Funcionarios() {
  const [funcionarios, setFuncionarios] = useState([]);
  const [nome, setNome] = useState('');
  const [cargo, setCargo] = useState('');
  const [setor, setSetor] = useState('');

  useEffect(() => {
    buscarFuncionarios();
  }, []);

  const buscarFuncionarios = async () => {
    try {
      const res = await funcionarioService.listar();
      setFuncionarios(res.data);
    } catch (err) {
      console.error('Erro ao carregar funcionários', err);
    }
  };

  const salvar = async () => {
    if (!nome || !cargo || !setor) return alert('Preencha todos os campos!');
    try {
      await funcionarioService.criar({ nome, cargo, setor });
      setNome('');
      setCargo('');
      setSetor('');
      buscarFuncionarios();
    } catch (err) {
      console.error('Erro ao salvar funcionário', err);
    }
  };

  return (
    <div>
      <h2>Funcionários</h2>

      <div className="card">
        <h3>Cadastrar funcionário</h3>
        <input
          type="text"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          type="text"
          placeholder="Cargo (ex: Operador)"
          value={cargo}
          onChange={(e) => setCargo(e.target.value)}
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
      {funcionarios.length === 0 && <p className="vazio">Nenhum funcionário registrado.</p>}
      <ul className="lista">
        {funcionarios.map((f) => (
          <li key={f.id}>
            <strong>{f.nome}</strong>
            <span className="tag">— {f.cargo} · {f.setor}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
