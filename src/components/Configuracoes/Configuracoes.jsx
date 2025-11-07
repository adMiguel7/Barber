import React, { useState } from "react";
import "./Configuracoes.css";
import { FaUser, FaLock, FaTrash } from "react-icons/fa";

function Configuracoes() {
  const [nome, setNome] = useState("Thomas");
  const [salao, setSalao] = useState("ThomasBarber");
  const [telefone, setTelefone] = useState("(81) 92472-1234");

  const handleSalvar = () => {
    alert("Dados salvos com sucesso!");
  };

  return (
    <div className="configuracoes-container">
      <aside className="config-sidebar">
        <div className="perfil-box">
          <div className="perfil-avatar"></div>
          <h3>{nome}</h3>
          <span>{telefone}</span>
        </div>
        <nav className="perfil-menu">
          <button className="perfil-item active">
            <FaUser /> Dados pessoais
          </button>
          <button className="perfil-item">
            <FaLock /> Alterar senha
          </button>
          <button className="perfil-item">
            <FaTrash /> Excluir conta
          </button>
        </nav>
      </aside>
      
      <main className="config-conteudo">
        <div className="config-header">
          <h2>Dados pessoais</h2>
          <button className="btn-salvar" onClick={handleSalvar}>
            Salvar
          </button>
        </div>

        <div className="form-group">
          <label>Seu nome</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Nome do Salão ou Barbearia</label>
          <input
            type="text"
            value={salao}
            onChange={(e) => setSalao(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Número de celular para acesso</label>
          <input
            type="text"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />
        </div>
      </main>
    </div>
  );
}

export default Configuracoes;
