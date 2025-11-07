import React, { useState, useMemo } from "react";
import { FaEdit, FaTrashAlt, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "./Clientes.css";

/* ==================== DADOS INICIAIS ==================== */
const historicoInicial = [
  { nome: "Matheus", servico: "Tesoura + Sobrancelha", data: "2025-10-06", horario: "14:00", valor: 45, status: "Concluído" },
  { nome: "Silva", servico: "Sobrancelha", data: "2025-10-06", horario: "15:00", valor: 20, status: "Concluído" },
  { nome: "Gustavo", servico: "Social", data: "2025-10-06", horario: "17:00", valor: 30, status: "Cancelado" },
  { nome: "Barbosa", servico: "Degradê navalhado + Barba", data: "2025-10-07", horario: "09:00", valor: 55, status: "Concluído" },
  { nome: "Lucas", servico: "Química", data: "2025-10-07", horario: "12:00", valor: 40, status: "Concluído" },
  { nome: "Tadeu", servico: "Degradê + Barba", data: "2025-10-08", horario: "10:00", valor: 50, status: "Cancelado" },
  { nome: "Bigode", servico: "Degradê", data: "2025-10-08", horario: "10:00", valor: 50, status: "Concluído" },
  { nome: "Lucas", servico: "Barba", data: "2025-10-08", horario: "10:00", valor: 50, status: "Concluído" },
  { nome: "João", servico: "Corte + Hidratação", data: "2025-10-09", horario: "14:30", valor: 80, status: "Concluído" },
  { nome: "Pedro", servico: "Social + Sobrancelha", data: "2025-10-10", horario: "16:00", valor: 40, status: "Concluído" },
  { nome: "Cleiton", servico: "Social", data: "2025-10-10", horario: "17:00", valor: 40, status: "Concluído" },
  { nome: "Matheus", servico: "Corte Social", data: "2025-10-06", horario: "11:00", valor: 90, status: "Concluído" },
];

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
  const [historico, setHistorico] = useState(historicoInicial);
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
    setHistorico((prev) =>
      prev.map((c) => (c === editando ? { ...formData } : c))
    );
    fecharEdicao();
  };

  const excluirItem = (item) => {
    if (window.confirm(`Excluir o registro de ${item.nome}?`)) {
      setHistorico((prev) => prev.filter((c) => c !== item));
    }
  };

  /* ==================== RENDERIZAÇÃO ==================== */
  return (
    <div className="historico-container">
      <h1>💈 Histórico Semanal de Clientes</h1>
      <p className="subtitulo">Veja os atendimentos organizados de segunda a domingo</p>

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
          const atendimentos = historico.filter((h) => h.data === dataStr);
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
                        <span>R$ {item.valor.toFixed(2)}</span>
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
