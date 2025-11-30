import React, { useState, useEffect } from "react";
import api from "../../api";
import "./Configuracoes.css";
import { FaUser, FaLock, FaTrash } from "react-icons/fa";

function Configuracoes() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dados");

  // Buscar dados do usuário ao montar
  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const response = await api.get("/auth/me");
      setNome(response.data.name || "");
      setEmail(response.data.email || "");
      setTelefone(response.data.phoneNumber || "");
    } catch (error) {
      console.error("Erro ao buscar dados do usuário:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSalvar = async () => {
    try {
      const payload = {
        name: nome,
        phoneNumber: telefone,
      };
      
      if (novaSenha && novaSenha.length >= 8) {
        payload.password = novaSenha;
      }
      
      await api.put("/auth/update/me", payload);
      alert("Dados salvos com sucesso!");
      setNovaSenha("");
    } catch (error) {
      alert("Erro ao salvar dados: " + (error.response?.data?.message || error.message));
      console.error(error);
    }
  };

  if (loading) {
    return <div className="configuracoes-container"><p>Carregando...</p></div>;
  }

  return (
    <div className="configuracoes-container">
      <aside className="config-sidebar">
        <div className="perfil-box">
          <div className="perfil-avatar"></div>
          <h3>{nome || "Usuário"}</h3>
          <span>{telefone || "Sem telefone"}</span>
        </div>
        <nav className="perfil-menu">
          <button 
            className={`perfil-item ${activeTab === "dados" ? "active" : ""}`}
            onClick={() => setActiveTab("dados")}
          >
            <FaUser /> Dados pessoais
          </button>
          <button 
            className={`perfil-item ${activeTab === "senha" ? "active" : ""}`}
            onClick={() => setActiveTab("senha")}
          >
            <FaLock /> Alterar senha
          </button>
        </nav>
      </aside>
      
      <main className="config-conteudo">
        <div className="config-header">
          <h2>{activeTab === "dados" ? "Dados pessoais" : "Alterar senha"}</h2>
          <button className="btn-salvar" onClick={handleSalvar}>
            Salvar
          </button>
        </div>

        {activeTab === "dados" && (
          <>
            <div className="form-group">
              <label>Seu nome</label>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Email (não editável)</label>
              <input
                type="email"
                value={email}
                disabled
                style={{ backgroundColor: '#e0e0e0' }}
              />
            </div>

            <div className="form-group">
              <label>Número de celular</label>
              <input
                type="text"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
              />
            </div>
          </>
        )}

        {activeTab === "senha" && (
          <div className="form-group">
            <label>Nova senha (mínimo 8 caracteres)</label>
            <input
              type="password"
              value={novaSenha}
              onChange={(e) => setNovaSenha(e.target.value)}
              placeholder="Digite a nova senha"
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default Configuracoes;
