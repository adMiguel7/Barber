import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";

import Sidebar from "./components/Sidebar/Sidebar";
import Header from "./components/Header/Header";
import Dashboard from "./components/Dashboard/Dashboard";
import Agendamentos from "./components/Agendamento/Agendamentos";
import Servicos from "./components/Servicos/Servicos";
import Clientes from "./components/Clientes/Clientes";
import Configuracoes from "./components/Configuracoes/Configuracoes";
import LoginPage from "./components/Login/Login";

import { Homepage } from './site/Homepage/Homepage'
import { SegundaSec }  from './site/segunda_Secao/SegundaSec'
import { Terceira_secao } from './site/terceira_Secao/Terceira_secao'
import { Quinta_Secao } from './site/quinta_Secao/Quinta_Secao'
import { Footer } from './site/footer/Footer'

import "./App.css";

// Componente para proteger rotas que requerem autenticação
function PrivateRoute({ children }) {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const token = localStorage.getItem('token');
  
  if (!isAuthenticated || !token) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

// Componente para redirecionar usuários já logados
function PublicRoute({ children }) {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const token = localStorage.getItem('token');
  
  if (isAuthenticated && token) {
    return <Navigate to="/agendamentos" replace />;
  }
  
  return children;
}

export default function App() {
  const [agendamentos, setAgendamentos] = useState({});
  const quantidadeAgendamentos = Object.keys(agendamentos).length;

  return (
    <Router>
      <Routes>
        {/* Redireciona a raiz para login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* rota para login */}
        <Route path="/login" element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        } />

        {/* site público */}
        <Route
          path="/site"
          element={
            <>
              <Homepage />
              <SegundaSec />
              <Terceira_secao />
              <Quinta_Secao />
              <Footer />
            </>
          }
        />

        {/* painel administrativo - protegido */}
        <Route
          path="/admin/*"
          element={
            <PrivateRoute>
              <div
                style={{
                  display: "flex",
                  minHeight: "100vh",
                  overflow: "hidden",
                }}
              >
                <Sidebar quantidadeAgendamentos={quantidadeAgendamentos} />
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                  }}
                >
                  <Header />
                  <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
                    <Routes>
                      <Route path="/" element={<Agendamentos agendamentos={agendamentos} setAgendamentos={setAgendamentos} />} />
                      <Route
                        path="/agendamentos"
                        element={
                          <Agendamentos
                            agendamentos={agendamentos}
                            setAgendamentos={setAgendamentos}
                          />
                        }
                      />
                      <Route path="/servicos" element={<Servicos />} />
                      <Route path="/clientes" element={<Clientes />} />
                      <Route path="/configuracoes" element={<Configuracoes />} />
                    </Routes>
                  </div>
                </div>
              </div>
            </PrivateRoute>
          }
        />
        
        {/* Redireciona rotas antigas para as novas */}
        <Route path="/agendamentos" element={<Navigate to="/admin/agendamentos" replace />} />
        <Route path="/servicos" element={<Navigate to="/admin/servicos" replace />} />
        <Route path="/clientes" element={<Navigate to="/admin/clientes" replace />} />
        <Route path="/configuracoes" element={<Navigate to="/admin/configuracoes" replace />} />
      </Routes>
    </Router>
  );
}
