import React, { useState } from 'react';
import './Terceira_secao.css';
import primeira_card from '../../assets/img/primeira_card.png';
import segundo_card from '../../assets/img/segundo_card.png';
import terceiro_card from '../../assets/img/terceiro_card.png';
import quarto_card from '../../assets/img/quarto_card.png';

export const Terceira_secao = () => {
  const [showModal, setShowModal] = useState(false);
  const [step, setStep] = useState(0);
  const [selectedServico, setSelectedServico] = useState(null);
  const [selectedHorario, setSelectedHorario] = useState(null);

  const serviços = [
    { nome: 'Barba 15min', preco: 20 },
    { nome: 'Cavanhaque 15min', preco: 18 },
    { nome: 'Corte degrade 40min', preco: 30 },
    { nome: 'Corte degrade + barba 1h', preco: 50 },
    { nome: 'Corte degrade navalhado 45min', preco: 28 },
    { nome: 'Corte infantil 40min', preco: 30 },
    { nome: 'Corte tesoura 30min', preco: 35 },
    { nome: 'Corte social 30min', preco: 30 },
    { nome: 'Luzes platinada 35min', preco: 45 },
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

  const reset = () => {
    setStep(0);
    setSelectedServico(null);
    setSelectedHorario(null);
    setShowModal(false);
  };

  const cards = [
    { img: primeira_card, nome: 'CABELO', preco: 35 },
    { img: segundo_card, nome: 'SIMPLES', preco: 25 },
    { img: terceiro_card, nome: 'BARBA', preco: 30 },
    { img: quarto_card, nome: 'CABELO + BARBA', preco: 65 },
  ];

  return (
    <div className='main-terceira'>
      <div className="bloco_titulo_planos">
        <h1 className="titulo_planos">Principais Serviços da Barbearia</h1>
        <button className='btn_agendar' onClick={() => setShowModal(true)}>AGENDAR AGORA</button>
      </div>

      <div className="bloco_cortes">
        {cards.map((c, i) => (
          <div key={i} className="card">
            <img className='img_corte' src={c.img} alt={c.nome} />
            <p className='titulo_corte'>{c.nome}</p>
            <p>R$ {c.preco},00</p>
          </div>
        ))}
      </div>

      {/* MODAL DE AGENDAMENTO */}
      {showModal && (
        <div className="modal-overlay" onClick={reset}>
          <div className="modal" onClick={e => e.stopPropagation()}>

            <div className="modal-header">
              <h2>Agendamento</h2>
              <span>Passo {step + 1} de 3</span>
            </div>

            {/* Passo 0: Escolher serviço */}
            {step === 0 && (
              <div className="step">
                <h3>Escolha o Serviço</h3>
                <div className="servicos-grid">
                  {serviços.map((s, i) => (
                    <div
                      key={i}
                      className={`servico-card ${selectedServico === s ? 'ativo' : ''}`}
                      onClick={() => { setSelectedServico(s); setStep(1); }}
                    >
                      <p>{s.nome}</p>
                      <p>R$ {s.preco}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Passo 1: Escolher horário */}
            {step === 1 && (
              <div className="step">
                <h3>Escolha o Horário</h3>
                <div className="horarios-grid">
                  {horarios.map((h, i) => (
                    <button
                      key={i}
                      className={`horario-btn ${selectedHorario === h ? 'ativo' : ''}`}
                      onClick={() => { setSelectedHorario(h); setStep(2); }}
                    >
                      {h}
                    </button>
                  ))}
                </div>
                <button className="btn-voltar" onClick={() => setStep(0)}>Voltar</button>
              </div>
            )}

            {/* Passo 2: Tela de confirmação */}
            {step === 2 && (
              <div className="step confirmacao">
                <p>Serviço: <strong>{selectedServico.nome}</strong></p>
                <p>Horário: <strong>{selectedHorario}</strong></p>
                <div className="btns-confirmacao">
                  <button className="btn-voltar" onClick={() => setStep(1)}>Voltar</button>
                  <button className="btn-confirmar" onClick={() => { alert(`Agendamento confirmado!\nServiço: ${selectedServico.nome}\nHorário: ${selectedHorario}`); reset(); }}>Confirmar</button>
                </div>
              </div>
            )}

            <button className="btn-fechar" onClick={reset}>Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
};
