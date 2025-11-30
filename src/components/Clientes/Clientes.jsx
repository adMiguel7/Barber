import React, { useState, useMemo, useEffect } from "react";
import api from "../../api";
import { FaEdit, FaTrashAlt, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "./Clientes.css";

/* ==================== FUNÇÕES AUXILIARES ==================== */
// Corrigido para que a semana comece na segunda-feira
const getWeekDays = (currentDate) => {
  const date = new Date(currentDate);
  const day = date.getDay();
  const diff = (day === 0 ? -6 : 1) - day; // ajusta domingo para o final
  const monday = new Date(date);
  monday.setDate(date.getDate() + diff);

  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    days.push(d);
  }
  return days;
};

const formatDate = (date) => date.toISOString().split("T")[0];

/* ==================== COMPONENTE PRINCIPAL ==================== */
const Clientes = () => {
  const [clients, setClients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Buscar dados do back-end ao montar o componente
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Buscar clientes
        const clientsResponse = await api.get("/api/clients");
        setClients(clientsResponse.data);
        
        // Buscar agendamentos (para admin)
        try {
          const appointmentsResponse = await api.get("/api/appointments/admin");
          // Transform appointments to the expected format
          const formattedAppointments = appointmentsResponse.data.map(apt => ({
            id: apt.id,
            nome: apt.clientName,
            servico: apt.serviceName,
            data: apt.startTime?.split('T')[0],
            horario: apt.startTime?.split('T')[1]?.substring(0, 5),
            valor: apt.serviceValue || 0,
            status: apt.status === 'SCHEDULED' ? 'Agendado' : 
                   apt.status === 'COMPLETED' ? 'Concluído' : 
                   apt.status === 'CANCELLED' ? 'Cancelado' : apt.status
          }));
          setAppointments(formattedAppointments);
        } catch (err) {
          console.log("Agendamentos não disponíveis:", err);
        }
      } catch (error) {
        console.error("Erro ao buscar dados:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  
  const [editando, setEditando] = useState(null);
  const [formData, setFormData] = useState({
    nome: "",
    servico: "",
    data: "",
    horario: "",
    valor: "",
    status: "",
  });
  const [weekStart, setWeekStart] = useState(new Date());

  /* Gera os dias da semana sempre começando na segunda */
  const semanaAtual = useMemo(() => getWeekDays(weekStart), [weekStart]);

  /* Navegação entre semanas */
  const mudarSemana = (offsetDias) => {
    setWeekStart((prev) => {
      const novaData = new Date(prev);
      novaData.setDate(novaData.getDate() + offsetDias);
      return novaData;
    });
  };

  /* CRUD */
  const abrirEdicao = (item) => {
    setEditando(item);
    setFormData({ ...item });
  };

  const fecharEdicao = () => setEditando(null);

  const salvarEdicao = () => {
    setAppointments((prev) =>
      prev.map((c) => (c === editando ? { ...formData } : c))
    );
    fecharEdicao();
  };

  const excluirItem = async (item) => {
    if (window.confirm(`Excluir o registro de ${item.nome}?`)) {
      try {
        if (item.id) {
          await api.delete(`/api/appointments/${item.id}`);
        }
        setAppointments((prev) => prev.filter((c) => c !== item));
      } catch (error) {
        console.error("Erro ao excluir:", error);
        alert("Erro ao excluir registro");
      }
    }
  };

  /* ==================== RENDERIZAÇÃO ==================== */
  // Novo cliente
  const [novoCliente, setNovoCliente] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    password: "",
  });
  const [modalNovo, setModalNovo] = useState(false);

  const criarCliente = async () => {
    try {
      await api.post("/api/clients", novoCliente);
      // Refresh clients list
      const response = await api.get("/api/clients");
      setClients(response.data);
      setModalNovo(false);
      setNovoCliente({ name: "", email: "", phoneNumber: "", password: "" });
      alert("Cliente criado com sucesso!");
    } catch (error) {
      alert("Erro ao criar cliente: " + (error.response?.data?.message || error.message));
      console.error(error);
    }
  };

  if (loading) {
    return <div className="historico-container"><p>Carregando...</p></div>;
  }

  return (
    <div className="historico-container">
      <h1>💈 Histórico Semanal de Clientes</h1>
      <p className="subtitulo">Veja os atendimentos organizados de segunda a domingo</p>

      <button style={{marginBottom: 16}} onClick={() => setModalNovo(true)}>
        ➕ Novo Cliente
      </button>

      {/* Modal Novo Cliente */}
      {modalNovo && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Novo Cliente</h2>
            {[{ label: "Nome", key: "name", type: "text" },
              { label: "Email", key: "email", type: "email" },
              { label: "Telefone", key: "phoneNumber", type: "tel" },
              { label: "Senha", key: "password", type: "password" }].map((field) => (
              <label key={field.key}>
                {field.label}:
                <input
                  type={field.type}
                  value={novoCliente[field.key]}
                  onChange={(e) => setNovoCliente({ ...novoCliente, [field.key]: e.target.value })}
                />
              </label>
            ))}
            <div className="modal-buttons">
              <button className="salvar" onClick={criarCliente}>
                Salvar
              </button>
              <button className="cancelar" onClick={() => setModalNovo(false)}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navegação */}
      <div className="week-navigation">
        <button onClick={() => mudarSemana(-7)}>
          <FaArrowLeft /> Semana Anterior
        </button>
        <button onClick={() => mudarSemana(7)}>
          Próxima Semana <FaArrowRight />
        </button>
      </div>

      {/* Grade de dias */}
      <div className="week-grid">
        {semanaAtual.map((dia) => {
          const dataStr = formatDate(dia);
          const atendimentos = appointments.filter((h) => h.data === dataStr);
          const diaFormatado = dia.toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "2-digit",
            month: "2-digit",
          });

          return (
            <div key={dataStr} className="day-column">
              <h2>{diaFormatado}</h2>

              {atendimentos.length === 0 ? (
                <p className="sem-dados">Nenhum atendimento</p>
              ) : (
                <div className="servicos-wrapper">
                  {atendimentos.map((item, index) => (
                    <div
                      key={index}
                      className={`servico-card ${
                        item.status === "Concluído" ? "concluido" : "cancelado"
                      }`}
                    >
                      <div className="info">
                        <span className="emoji">
                          {item.status === "Concluído" ? "✅" : "❌"}
                        </span>
                        <strong>{item.nome}</strong>
                      </div>
                      <p>{item.servico}</p>

                      <div className="detalhes">
                        <span>{item.horario}</span> |{" "}
                        <span>R$ {typeof item.valor === 'number' ? item.valor.toFixed(2) : item.valor}</span>
                      </div>

                      <div className="acoes">
                        <button onClick={() => abrirEdicao(item)}>
                          <FaEdit />
                        </button>
                        <button onClick={() => excluirItem(item)}>
                          <FaTrashAlt />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Modal de Edição */}
      {editando && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Editar Atendimento</h2>

            {[
              { label: "Cliente", key: "nome", type: "text" },
              { label: "Serviço", key: "servico", type: "text" },
              { label: "Data", key: "data", type: "date" },
              { label: "Horário", key: "horario", type: "time" },
              { label: "Valor (R$)", key: "valor", type: "number" },
            ].map((field) => (
              <label key={field.key}>
                {field.label}:
                <input
                  type={field.type}
                  value={formData[field.key]}
                  onChange={(e) =>
                    setFormData({ ...formData, [field.key]: e.target.value })
                  }
                />
              </label>
            ))}

            <label>
              Status:
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option>Concluído</option>
                <option>Cancelado</option>
              </select>
            </label>

            <div className="modal-buttons">
              <button className="salvar" onClick={salvarEdicao}>
                Salvar
              </button>
              <button className="cancelar" onClick={fecharEdicao}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Clientes;
