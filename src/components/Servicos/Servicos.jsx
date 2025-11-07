import React, { useState } from "react";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import HairIcon from '@mui/icons-material/ContentCut';
import BeardIcon from '@mui/icons-material/Face';
import ChemicalIcon from '@mui/icons-material/Science';
import SpaIcon from '@mui/icons-material/Spa';
import "./Servicos.css";

const iconeServico = {
  "Bigode": <BeardIcon style={{ fontSize: 30, color: "#ff9800" }} />,
  "Cabelo": <HairIcon style={{ fontSize: 30, color: "#4caf50" }} />,
  "Cabelo + Barba": <HairIcon style={{ fontSize: 30, color: "#2196f3" }} />,
  "Degrade": <HairIcon style={{ fontSize: 30, color: "#673ab7" }} />,
  "Navalhado": <BeardIcon style={{ fontSize: 30, color: "#f44336" }} />,
  "Pigmentaçao": <ChemicalIcon style={{ fontSize: 30, color: "#9c27b0" }} />,
  "Quimicas": <ChemicalIcon style={{ fontSize: 30, color: "#3f51b5" }} />,
  "Hidratação": <SpaIcon style={{ fontSize: 30, color: "#009688" }} />,
  "Serviço Exemplo": <HairIcon style={{ fontSize: 30, color: "#607d8b" }} />,
};

const Servicos = () => {
  const [servicos, setServicos] = useState([
    { nome: "Serviço Exemplo", duracao: "1h:00min", valor: "R$50,00" },
    { nome: "Bigode", duracao: "2h:00min", valor: "R$30,00" },
    { nome: "Cabelo", duracao: "1h:00min", valor: "R$25,00" },
    { nome: "Cabelo + Barba", duracao: "1h:20min", valor: "R$40,00" },
    { nome: "Degrade", duracao: "30min", valor: "R$15,00" },
    { nome: "Navalhado", duracao: "30min", valor: "R$15,00" },
    { nome: "Pigmentaçao", duracao: "25min", valor: "R$15,00" },
    { nome: "Quimicas", duracao: "1h:20min", valor: "R$15,00" },
    { nome: "Hidratação", duracao: "1h:30min", valor: "R$80,00" },
  ]);

  const [pesquisa, setPesquisa] = useState("");
  const [modalAberto, setModalAberto] = useState(false);
  const [servicoAtual, setServicoAtual] = useState({ nome: "", duracao: "", valor: "" });
  const [editando, setEditando] = useState(false);
  const [indexEdicao, setIndexEdicao] = useState(null);

  const servicosFiltrados = servicos.filter(servico =>
    servico.nome.toLowerCase().includes(pesquisa.toLowerCase())
  );

  const abrirAdicionar = () => {
    setServicoAtual({ nome: "", duracao: "", valor: "" });
    setEditando(false);
    setModalAberto(true);
  };

  const abrirEditar = (servico, index) => {
    setServicoAtual(servico);
    setIndexEdicao(index);
    setEditando(true);
    setModalAberto(true);
  };

  const salvarServico = () => {
    if (!servicoAtual.nome || !servicoAtual.duracao || !servicoAtual.valor) return;

    if (editando) {
      const novosServicos = [...servicos];
      novosServicos[indexEdicao] = servicoAtual;
      setServicos(novosServicos);
    } else {
      setServicos([...servicos, servicoAtual]);
    }
    setModalAberto(false);
  };

  const excluirServico = (index) => {
    if (window.confirm("Deseja excluir este serviço?")) {
      const novos = [...servicos];
      novos.splice(index, 1);
      setServicos(novos);
    }
  };

  return (
    <div className="servicos-container">
      <div className="servicos-header">
        <input
          type="text"
          placeholder="🔍 Pesquisar serviço..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
          className="pesquisa-input"
        />
        <button className="add-btn" onClick={abrirAdicionar}>➕ Adicionar</button>
      </div>

      <div className="servicos-lista">
        {servicosFiltrados.length > 0 ? (
          servicosFiltrados.map((servico, index) => (
            <div className="servico-card" key={index}>
              <div className="servico-icone">{iconeServico[servico.nome] || <HairIcon style={{ fontSize: 30 }} />}</div>
              <div className="servico-info">
                <span className="nome">{servico.nome}</span>
                <span className="duracao">⏱ {servico.duracao}</span>
              </div>
              <div className="servico-actions">
                <span className="valor">{servico.valor}</span>
                <button className="edit-btn" onClick={() => abrirEditar(servico, index)}><FaEdit /></button>
                <button className="delete-btn" onClick={() => excluirServico(index)}><FaTrashAlt /></button>
              </div>
            </div>
          ))
        ) : (
          <p className="sem-servicos">Nenhum serviço encontrado</p>
        )}
      </div>

      {modalAberto && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editando ? "Editar Serviço" : "Adicionar Serviço"}</h3>
            <input
              type="text"
              placeholder="Nome"
              value={servicoAtual.nome}
              onChange={(e) => setServicoAtual({ ...servicoAtual, nome: e.target.value })}
            />
            <input
              type="text"
              placeholder="Duração"
              value={servicoAtual.duracao}
              onChange={(e) => setServicoAtual({ ...servicoAtual, duracao: e.target.value })}
            />
            <input
              type="text"
              placeholder="Valor"
              value={servicoAtual.valor}
              onChange={(e) => setServicoAtual({ ...servicoAtual, valor: e.target.value })}
            />
            <div className="modal-actions">
              <button className="btn-cancelar" onClick={() => setModalAberto(false)}>Cancelar</button>
              <button className="btn-salvar" onClick={salvarServico}>{editando ? "Salvar" : "Adicionar"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Servicos;
