import { useState } from "react";
import { CalendarDays, Clock, Scissors, Phone, User, X, Plus, Edit, Trash } from "lucide-react";
import "./agendamentos.css";

export default function Agendamentos() {
  const [dataSelecionada, setDataSelecionada] = useState(new Date());
  const [modalAberto, setModalAberto] = useState(false);
  const [modalNovo, setModalNovo] = useState(false);
  const [editando, setEditando] = useState(null);

  const [agendamentos, setAgendamentos] = useState({
    "2025-10-05": [
      { hora: "09:00", cliente: "Carlos Lima", servico: "Corte Social", telefone: "32911111111" },
      { hora: "10:00", cliente: "Marcos Paulo", servico: "Barba Completa", telefone: "32922222222" },
    ],
    "2025-10-10": [
      { hora: "13:00", cliente: "André Souza", servico: "Corte Degradê", telefone: "32933333333" },
    ],
    "2025-10-15": [
      { hora: "15:00", cliente: "Felipe Rocha", servico: "Corte + Barba", telefone: "32944444444" },
    ],
    "2025-10-19": [
      { hora: "09:00", cliente: "João Silva", servico: "Corte + Barba", telefone: "32999999999" },
      { hora: "10:00", cliente: "Pedro Rocha", servico: "Corte Degradê", telefone: "32888888888" },
      { hora: "13:00", cliente: "Gustavo Bigode", servico: "Química", telefone: "32777777777" },
    ],
    "2025-10-28": [
      { hora: "11:00", cliente: "Lucas Oliveira", servico: "Corte + Sobrancelha", telefone: "32666666666" },
    ],
  });

  const agendamentosDia =
    agendamentos[dataSelecionada.toISOString().split("T")[0]] || [];

  const diasNoMes = new Date(
    dataSelecionada.getFullYear(),
    dataSelecionada.getMonth() + 1,
    0
  ).getDate();

  const mesAtual = dataSelecionada.toLocaleString("pt-BR", { month: "long" });
  const anoAtual = dataSelecionada.getFullYear();

  const handleDiaClick = (dia) => {
    const data = new Date(dataSelecionada);
    data.setDate(dia);
    setDataSelecionada(data);
    setModalAberto(true);
  };

  const mudarMes = (offset) => {
    const novaData = new Date(dataSelecionada);
    novaData.setMonth(novaData.getMonth() + offset);
    setDataSelecionada(novaData);
  };

  const dataISO = (dia) =>
    `${dataSelecionada.getFullYear()}-${String(
      dataSelecionada.getMonth() + 1
    ).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;

  // --- NOVO AGENDAMENTO ---
  const [novoAgendamento, setNovoAgendamento] = useState({
    data: "",
    hora: "",
    cliente: "",
    servico: "",
    telefone: "",
  });

  const salvarAgendamento = () => {
    if (!novoAgendamento.data || !novoAgendamento.hora || !novoAgendamento.cliente) return;
    setAgendamentos((prev) => {
      const lista = prev[novoAgendamento.data] || [];
      let atualizados;

      if (editando !== null) {
        // editar existente
        atualizados = [...lista];
        atualizados[editando] = { ...novoAgendamento };
      } else {
        atualizados = [...lista, novoAgendamento];
      }

      return { ...prev, [novoAgendamento.data]: atualizados };
    });

    setModalNovo(false);
    setEditando(null);
    setNovoAgendamento({ data: "", hora: "", cliente: "", servico: "", telefone: "" });
  };

  const editarAgendamento = (index) => {
    const dataStr = dataSelecionada.toISOString().split("T")[0];
    setNovoAgendamento({ ...agendamentosDia[index], data: dataStr });
    setEditando(index);
    setModalNovo(true);
  };

  const excluirAgendamento = (index) => {
    const dataStr = dataSelecionada.toISOString().split("T")[0];
    setAgendamentos((prev) => {
      const atualizados = [...prev[dataStr]];
      atualizados.splice(index, 1);
      return { ...prev, [dataStr]: atualizados };
    });
  };

  return (
    <div className="agenda-container">
      <header className="agenda-header">
        <h1>
          <CalendarDays size={26} />{" "}
          {mesAtual.charAt(0).toUpperCase() + mesAtual.slice(1)} {anoAtual}
        </h1>
        <div className="mes-controls">
          <button onClick={() => mudarMes(-1)}>◀</button>
          <button onClick={() => mudarMes(1)}>▶</button>
        </div>
      </header>

      <div className="top-bar">
        <button className="novo-btn" onClick={() => setModalNovo(true)}>
          <Plus size={18} /> Novo Agendamento
        </button>
      </div>

      <div className="calendario-grid">
        {["D", "S", "T", "Q", "Q", "S", "S"].map((d) => (
          <div key={d} className="dia-header">{d}</div>
        ))}

        {[...Array(diasNoMes)].map((_, i) => {
          const dia = i + 1;
          const temAgendamento = agendamentos[dataISO(dia)];
          return (
            <div
              key={dia}
              className={`dia-bloco ${temAgendamento ? "tem-agendamento" : ""}`}
              onClick={() => handleDiaClick(dia)}
            >
              <span>{dia}</span>
              {temAgendamento && <div className="marcador"></div>}
            </div>
          );
        })}
      </div>

      {modalAberto && (
        <div className="modal-overlay">
          <div className="modal-conteudo">
            <button className="fechar" onClick={() => setModalAberto(false)}>
              <X size={22} />
            </button>
            <h2>
              {dataSelecionada.toLocaleDateString("pt-BR", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </h2>

            {agendamentosDia.length > 0 ? (
              <div className="lista-agendamentos">
                {agendamentosDia.map((ag, index) => (
                  <div key={index} className="agendamento-card">
                    <div className="hora">
                      <Clock size={16} /> {ag.hora}
                    </div>
                    <div className="info">
                      <p><User size={14} /> <strong>{ag.cliente}</strong></p>
                      <p><Scissors size={14} /> {ag.servico}</p>
                      <p><Phone size={14} /> {ag.telefone}</p>
                    </div>
                    <div className="acoes">
                      <button onClick={() => editarAgendamento(index)}>
                        <Edit size={16} />
                      </button>
                      <button onClick={() => excluirAgendamento(index)}>
                        <Trash size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="sem-agendamentos">Nenhum agendamento neste dia.</p>
            )}
          </div>
        </div>
      )}

      {modalNovo && (
        <div className="modal-overlay">
          <div className="modal-conteudo">
            <button className="fechar" onClick={() => setModalNovo(false)}>
              <X size={22} />
            </button>
            <h2>{editando !== null ? "Editar Agendamento" : "Novo Agendamento"}</h2>
            <div className="formulario">
              <input
                type="date"
                value={novoAgendamento.data}
                onChange={(e) =>
                  setNovoAgendamento({ ...novoAgendamento, data: e.target.value })
                }
              />
              <input
                type="time"
                placeholder="Hora"
                value={novoAgendamento.hora}
                onChange={(e) =>
                  setNovoAgendamento({ ...novoAgendamento, hora: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Cliente"
                value={novoAgendamento.cliente}
                onChange={(e) =>
                  setNovoAgendamento({ ...novoAgendamento, cliente: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Serviço"
                value={novoAgendamento.servico}
                onChange={(e) =>
                  setNovoAgendamento({ ...novoAgendamento, servico: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Telefone"
                value={novoAgendamento.telefone}
                onChange={(e) =>
                  setNovoAgendamento({ ...novoAgendamento, telefone: e.target.value })
                }
              />
              <button className="salvar" onClick={salvarAgendamento}>
                💾 Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
