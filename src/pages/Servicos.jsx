import React, { useState, useEffect } from 'react';
import { servicoService } from '../services/api';

export default function Servicos() {
  const [servicos, setServicos] = useState([]);
  const [descricao, setDescricao] = useState('');
  const [tipo, setTipo] = useState('');

  useEffect(() => {
    buscarServicos();
  }, []);

  const buscarServicos = async () => {
    try {
      const res = await servicoService.listar();
      setServicos(res.data);
    } catch (err) {
      console.error('Erro ao carregar serviços', err);
    }
  };

  const salvar = async () => {
    if (!descricao || !tipo) return alert('Preencha todos os campos!');
    try {
      await servicoService.criar({ descricao, tipo });
      setDescricao('');
      setTipo('');
      buscarServicos();
    } catch (err) {
      console.error('Erro ao salvar serviço', err);
    }
  };

  return (
    <div>
      <h2>Serviços</h2>

      <div className="card">
        <h3>Cadastrar serviço</h3>
        <input
          type="text"
          placeholder="Descrição do serviço"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <input
          type="text"
          placeholder="Tipo (ex: Manutenção)"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        />
        <button className="btn-primary" onClick={salvar}>Salvar</button>
      </div>

      <h3>Registros</h3>
      {servicos.length === 0 && <p className="vazio">Nenhum serviço registrado.</p>}
      <ul className="lista">
        {servicos.map((s) => (
          <li key={s.id}>
            <strong>{s.descricao}</strong>
            <span className="tag">— {s.tipo}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
