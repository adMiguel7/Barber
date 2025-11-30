import React, { useState, useEffect } from "react";
import api from "../../api";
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
  const [servicos, setServicos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [pesquisa, setPesquisa] = useState("");
  const [modalAberto, setModalAberto] = useState(false);
  const [servicoAtual, setServicoAtual] = useState({ 
    name: "", 
    durationInMinutes: "", 
    value: "",
    description: "",
    category: "Cabelo",
    isActive: true
  });
  const [editando, setEditando] = useState(false);
  const [servicoIdEdicao, setServicoIdEdicao] = useState(null);

  // Buscar serviços do backend
  useEffect(() => {
    fetchServicos();
  }, []);

  const fetchServicos = async () => {
    try {
      setLoading(true);
      const response = await api.get("/api/services");
      setServicos(response.data);
    } catch (error) {
      console.error("Erro ao buscar serviços:", error);
    } finally {
      setLoading(false);
    }
  };

  // Converter duração em minutos para formato legível
  const formatDuration = (minutes) => {
    if (!minutes) return "";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0 && mins > 0) return `${hours}h:${mins}min`;
    if (hours > 0) return `${hours}h:00min`;
    return `${mins}min`;
  };

  // Converter formato legível para minutos
  const parseDurationToMinutes = (duration) => {
    if (!duration) return 0;
    // Se já for número, retorna
    if (typeof duration === 'number') return duration;
    
    // Tenta extrair horas e minutos
    const match = duration.match(/(\d+)h?:?(\d+)?min?/);
    if (match) {
      const hours = parseInt(match[1]) || 0;
      const mins = parseInt(match[2]) || 0;
      return hours * 60 + mins;
    }
    return parseInt(duration) || 0;
  };

  const servicosFiltrados = servicos.filter(servico =>
    servico.name?.toLowerCase().includes(pesquisa.toLowerCase())
  );

  const abrirAdicionar = () => {
    setServicoAtual({ 
      name: "", 
      durationInMinutes: "", 
      value: "",
      description: "",
      category: "Cabelo",
      isActive: true
    });
    setEditando(false);
    setServicoIdEdicao(null);
    setModalAberto(true);
  };

  const abrirEditar = (servico) => {
    setServicoAtual({
      name: servico.name,
      durationInMinutes: servico.durationInMinutes,
      value: servico.value,
      description: servico.description || "",
      category: servico.category || "Cabelo",
      isActive: servico.isActive
    });
    setServicoIdEdicao(servico.id);
    setEditando(true);
    setModalAberto(true);
  };

  const salvarServico = async () => {
    if (!servicoAtual.name || !servicoAtual.durationInMinutes || !servicoAtual.value) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }
    
    try {
      const payload = {
        name: servicoAtual.name,
        description: servicoAtual.description || `Serviço de ${servicoAtual.name}`,
        value: parseFloat(servicoAtual.value),
        durationInMinutes: typeof servicoAtual.durationInMinutes === 'number' 
          ? servicoAtual.durationInMinutes 
          : parseDurationToMinutes(servicoAtual.durationInMinutes),
        category: servicoAtual.category || "Cabelo",
        isActive: servicoAtual.isActive !== undefined ? servicoAtual.isActive : true
      };

      if (editando && servicoIdEdicao) {
        await api.put(`/api/services/admin/${servicoIdEdicao}`, payload);
      } else {
        await api.post("/api/services/admin", payload);
      }
      
      await fetchServicos();
      setModalAberto(false);
    } catch (error) {
      alert("Erro ao salvar serviço: " + (error.response?.data?.message || error.message));
      console.error(error);
    }
  };

  const excluirServico = async (id) => {
    if (window.confirm("Deseja excluir este serviço?")) {
      try {
        await api.delete(`/api/services/admin/services/${id}`);
        await fetchServicos();
      } catch (error) {
        alert("Erro ao excluir serviço: " + (error.response?.data?.message || error.message));
        console.error(error);
      }
    }
  };

  if (loading) {
    return <div className="servicos-container"><p>Carregando serviços...</p></div>;
  }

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
          servicosFiltrados.map((servico) => (
            <div className="servico-card" key={servico.id}>
              <div className="servico-icone">{iconeServico[servico.name] || <HairIcon style={{ fontSize: 30 }} />}</div>
              <div className="servico-info">
                <span className="nome">{servico.name}</span>
                <span className="duracao">⏱ {servico.displayDuration || formatDuration(servico.durationInMinutes)}</span>
              </div>
              <div className="servico-actions">
                <span className="valor">{servico.displayValue || `R$${servico.value?.toFixed(2).replace('.', ',')}`}</span>
                <button className="edit-btn" onClick={() => abrirEditar(servico)}><FaEdit /></button>
                <button className="delete-btn" onClick={() => excluirServico(servico.id)}><FaTrashAlt /></button>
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
              value={servicoAtual.name}
              onChange={(e) => setServicoAtual({ ...servicoAtual, name: e.target.value })}
            />
            <input
              type="number"
              placeholder="Duração (minutos)"
              value={servicoAtual.durationInMinutes}
              onChange={(e) => setServicoAtual({ ...servicoAtual, durationInMinutes: parseInt(e.target.value) || "" })}
            />
            <input
              type="number"
              step="0.01"
              placeholder="Valor (ex: 50.00)"
              value={servicoAtual.value}
              onChange={(e) => setServicoAtual({ ...servicoAtual, value: e.target.value })}
            />
            <input
              type="text"
              placeholder="Descrição (mínimo 50 caracteres)"
              value={servicoAtual.description}
              onChange={(e) => setServicoAtual({ ...servicoAtual, description: e.target.value })}
            />
            <select
              value={servicoAtual.category}
              onChange={(e) => setServicoAtual({ ...servicoAtual, category: e.target.value })}
            >
              <option value="Cabelo">Cabelo</option>
              <option value="Barba">Barba</option>
              <option value="Química">Química</option>
              <option value="Tratamento">Tratamento</option>
              <option value="Combo">Combo</option>
            </select>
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
