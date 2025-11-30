import { useState, useEffect } from "react";
import api from "../../api";
import { CalendarDays, Clock, Scissors, Phone, User, X, Plus, Edit, Trash } from "lucide-react";
import "./Agendamentos.css";

export default function Agendamentos() {
  // Helper to get YYYY-MM-DD from Date
  const toISODate = (date) => date.toISOString().split("T")[0];

  // Always store selected date as a Date object at midnight
  const [dataSelecionada, setDataSelecionada] = useState(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return now;
  });
  const [modalAberto, setModalAberto] = useState(false);
  const [modalNovo, setModalNovo] = useState(false);
  const [editando, setEditando] = useState(null);
  const [loading, setLoading] = useState(true);

  const [agendamentos, setAgendamentos] = useState({});
  
  // Dados para dropdowns
  const [servicos, setServicos] = useState([]);
  const [barbeiros, setBarbeiros] = useState([]);
  const [clientes, setClientes] = useState([]);

  // Buscar dados do backend
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Buscar serviços
      const servicosResponse = await api.get("/api/services");
      setServicos(servicosResponse.data);
      
      // Buscar barbeiros
      try {
        const barbeirosResponse = await api.get("/api/barbers");
        setBarbeiros(barbeirosResponse.data);
      } catch (e) {
        console.log("Barbeiros não disponíveis");
      }
      
      // Buscar clientes
      try {
        const clientesResponse = await api.get("/api/clients");
        setClientes(clientesResponse.data);
      } catch (e) {
        console.log("Clientes não disponíveis");
      }
      
      // Buscar agendamentos
      try {
        const agendamentosResponse = await api.get("/api/appointments/admin");
        // Agrupar por data
        const agendamentosAgrupados = {};
        agendamentosResponse.data.forEach(apt => {
          const data = apt.startTime?.split('T')[0];
          if (!agendamentosAgrupados[data]) {
            agendamentosAgrupados[data] = [];
          }

          console.log("Agendamentos agrupados: ", agendamentosAgrupados);

          agendamentosAgrupados[data].push({
            id: apt.id,
            hora: apt.startTime?.split('T')[1]?.substring(0, 5),
            cliente: apt.clientName,
            clienteId: apt.clientId,
            servico: apt.serviceName,
            servicoId: apt.serviceId,
            barbeiroId: apt.barberId,
            telefone: "",
            status: apt.status
          });
        });
        setAgendamentos(agendamentosAgrupados);
      } catch (e) {
        console.log("Agendamentos não disponíveis");
      }
    } catch (error) {
      console.error("Erro ao buscar dados:", error);
    } finally {
      setLoading(false);
    }
  };

  // Always use normalized date string for lookup
  const agendamentosDia = agendamentos[toISODate(dataSelecionada)] || [];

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
    data.setHours(0, 0, 0, 0); // normalize to midnight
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
    clientId: "",
    serviceId: "",
    barberId: "",
  });

  const salvarAgendamento = async () => {
    if (!novoAgendamento.data || !novoAgendamento.hora || !novoAgendamento.clientId || !novoAgendamento.serviceId || !novoAgendamento.barberId) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }
    
    try {
      const payload = {
        serviceId: parseInt(novoAgendamento.serviceId),
        clientId: parseInt(novoAgendamento.clientId),
        barberId: parseInt(novoAgendamento.barberId),
        date: novoAgendamento.data,
        time: novoAgendamento.hora.length === 5 ? novoAgendamento.hora + ":00" : novoAgendamento.hora
      };
      
      console.log("Enviando payload:", JSON.stringify(payload, null, 2));
      
      await api.post("/api/appointments", payload);
      
      // Recarregar agendamentos
      await fetchData();
      
      setModalNovo(false);
      setEditando(null);
      setNovoAgendamento({ data: "", hora: "", clientId: "", serviceId: "", barberId: "" });
    } catch (error) {
      console.error("Erro completo:", error.response?.data);
      const errorMsg = error.response?.data?.message || 
                       error.response?.data?.details ? JSON.stringify(error.response.data.details) :
                       error.message;
      alert("Erro ao salvar agendamento: " + errorMsg);
    }
  };

  const editarAgendamento = (index) => {
    const agendamento = agendamentosDia[index];
    const dataStr = dataSelecionada.toISOString().split("T")[0];
    setNovoAgendamento({ 
      data: dataStr,
      hora: agendamento.hora,
      clientId: agendamento.clienteId || "",
      serviceId: agendamento.servicoId || "",
      barberId: agendamento.barbeiroId || ""
    });
    setEditando(index);
    setModalNovo(true);
  };

  const excluirAgendamento = async (index) => {
    const agendamento = agendamentosDia[index];
    if (window.confirm("Deseja cancelar este agendamento?")) {
      try {
        if (agendamento.id) {
          await api.delete(`/api/appointments/${agendamento.id}`);
        }
        await fetchData();
      } catch (error) {
        alert("Erro ao cancelar agendamento: " + (error.response?.data?.message || error.message));
        console.error(error);
      }
    }
  };

  if (loading) {
    return <div className="agenda-container"><p>Carregando...</p></div>;
  }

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
        {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => (
          <div key={i} className="dia-header">{d}</div>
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
              <select
                value={novoAgendamento.clientId}
                onChange={(e) =>
                  setNovoAgendamento({ ...novoAgendamento, clientId: e.target.value })
                }
              >
                <option value="">Selecione o Cliente</option>
                {clientes.map((cliente) => (
                  <option key={cliente.id} value={cliente.id}>
                    {cliente.name}
                  </option>
                ))}
              </select>
              <select
                value={novoAgendamento.serviceId}
                onChange={(e) =>
                  setNovoAgendamento({ ...novoAgendamento, serviceId: e.target.value })
                }
              >
                <option value="">Selecione o Serviço</option>
                {servicos.map((servico) => (
                  <option key={servico.id} value={servico.id}>
                    {servico.name} - {servico.displayValue || `R$${servico.value?.toFixed(2)}`}
                  </option>
                ))}
              </select>
              <select
                value={novoAgendamento.barberId}
                onChange={(e) =>
                  setNovoAgendamento({ ...novoAgendamento, barberId: e.target.value })
                }
              >
                <option value="">Selecione o Barbeiro</option>
                {barbeiros.map((barbeiro) => (
                  <option key={barbeiro.id} value={barbeiro.id}>
                    {barbeiro.name}
                  </option>
                ))}
              </select>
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
