import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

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

export default function App() {
  const [agendamentos, setAgendamentos] = useState({});
  const quantidadeAgendamentos = Object.keys(agendamentos).length;

  return (
    <Router>
      <Routes>
        {/* rota para login */}
        <Route path="/login" element={<LoginPage />} />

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

        {/* painel administrativo */}
        <Route
          path="/*"
          element={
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
                    <Route path="/" element={<agendamentos />} />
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
          }
        />
      </Routes>
    </Router>
  );
}
