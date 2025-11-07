import React, { useState } from 'react';
import './Card_Descubra.css';

const serviços = [
  { nome: 'Barba', tempo: '15min', preco: 20 },
  { nome: 'Cavanhaque', tempo: '15min', preco: 18 },
  { nome: 'Corte degrade', tempo: '40min', preco: 30 },
  { nome: 'Corte degrade + barba', tempo: '1h', preco: 40 },
  { nome: 'Corte degrade navalhado', tempo: '45min', preco: 28 },
  { nome: 'Corte degrade navalhado + barba', tempo: '1h 50min', preco: 50 },
  { nome: 'Corte infantil', tempo: '40min', preco: 30 },
  { nome: 'Corte tesoura', tempo: '30min', preco: 35 },
  { nome: 'Corte na tesoura + barba', tempo: '1h', preco: 45 },
  { nome: 'Corte social', tempo: '30min', preco: 30 },
  { nome: 'Corte social + barba', tempo: '1h', preco: 40 },
  { nome: 'Luzes platinada', tempo: '35min', preco: 45 },
  { nome: 'Pigmentação', tempo: '30min', preco: 20 },
  { nome: 'Sobrancelha', tempo: '5min', preco: 5 },
];

const gerarHorarios = () => {
  const horarios = [];
  for (let h = 9; h <= 19; h++) {
    horarios.push(`${h}:00`);
    if (h !== 19) horarios.push(`${h}:30`);
  }
  return horarios;
};
const horarios = gerarHorarios();

const Card_Descubra = () => {
  const [step, setStep] = useState(0);
  const [selectedServico, setSelectedServico] = useState(null);
  const [selectedHorario, setSelectedHorario] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const reset = () => {
    setStep(0);
    setSelectedServico(null);
    setSelectedHorario(null);
    setShowModal(false);
  };

  return (
    <div className="cartao-bloco">
      <div className="cartao">
        <div className="titulos">
          <h2 className="titulo-descubra">Agendamento</h2>
          <h1 className="titulo-servico">Serviços</h1>
        </div>
        <div className="bloco-btn">
          <button className="btn-agendar" onClick={() => setShowModal(true)}>Agendar</button>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={reset}>
          <div className="modal" onClick={e => e.stopPropagation()}>

            <div className="modal-header">
              <h2>
                {step === 0 && "Escolha o Serviço"}
                {step === 1 && "Escolha o Horário"}
                {step === 2 && "Confirmação"}
              </h2>
              <span>Passo {step + 1} de 3</span>
            </div>

            {/* Passo 0: Seleção de serviço */}
            {step === 0 && (
              <div className="servicos-grid">
                {serviços.map((s, idx) => (
                  <div
                    key={idx}
                    className={`servico-card ${selectedServico?.nome === s.nome ? 'ativo' : ''}`}
                    onClick={() => { setSelectedServico(s); setStep(1); }}
                  >
                    <p>{s.nome}</p>
                    <small>{s.tempo}</small>
                    <p>R$ {s.preco}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Passo 1: Seleção de horário */}
            {step === 1 && (
              <>
                <div className="horarios-grid">
                  {horarios.map((h, idx) => (
                    <div
                      key={idx}
                      className={`horario-btn ${selectedHorario === h ? 'ativo' : ''}`}
                      onClick={() => { setSelectedHorario(h); setStep(2); }}
                    >
                      {h}
                    </div>
                  ))}
                </div>
                <button className="btn-fechar" onClick={() => setStep(0)}>Voltar</button>
              </>
            )}

            {/* Passo 2: Confirmação */}
            {step === 2 && (
              <div className="confirmacao">
                <p><strong>Serviço:</strong> {selectedServico.nome}</p>
                <p><strong>Horário:</strong> {selectedHorario}</p>
                <div className="btns-confirmacao">
                  <button className="btn-voltar" onClick={() => setStep(1)}>Voltar</button>
                  <button className="btn-confirmar" onClick={() => {
                    alert(`Agendamento confirmado!\nServiço: ${selectedServico.nome}\nHorário: ${selectedHorario}`);
                    reset();
                  }}>Confirmar</button>
                </div>
              </div>
            )}

            {step !== 2 && <button className="btn-fechar" onClick={reset}>Fechar</button>}
          </div>
        </div>
      )}
    </div>
  );
};

export default Card_Descubra;
