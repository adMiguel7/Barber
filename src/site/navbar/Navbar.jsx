import React, { Component } from 'react';
import './Navbar.css';
import logo_nav from '../../assets/img/log.png';

export class Navbar extends Component {
  state = {
    showLogin: false,
    showRegister: false,
    isLogged: false,
    showHistorico: false,
    user: null,
    historico: [],
  };

  toggleLogin = () => {
    this.setState({ showLogin: !this.state.showLogin, showRegister: false });
  };

  toggleRegister = () => {
    this.setState({ showRegister: !this.state.showRegister, showLogin: false });
  };

  toggleHistorico = () => {
    this.setState({ showHistorico: !this.state.showHistorico });
  };

  closeModals = () => {
    this.setState({ showLogin: false, showRegister: false, showHistorico: false });
  };

  // Simula login
  handleLogin = (e) => {
    e.preventDefault();

    const fakeUser = {
      nome: 'João da Silva',
      email: 'joao@email.com',
    };

    const fakeHistorico = [
      { id: 1, data: '20/10/2025', servico: 'Corte de cabelo' },
      { id: 2, data: '10/10/2025', servico: 'Barba completa' },
    ];

    this.setState({
      isLogged: true,
      user: fakeUser,
      historico: fakeHistorico,
      showLogin: false,
    });

    localStorage.setItem('usuario', JSON.stringify(fakeUser));
  };

  handleLogout = () => {
    this.setState({
      isLogged: false,
      user: null,
      historico: [],
      showHistorico: false,
    });
    localStorage.removeItem('usuario');
  };

  componentDidMount() {
    const user = localStorage.getItem('usuario');
    if (user) {
      this.setState({
        isLogged: true,
        user: JSON.parse(user),
        historico: [
          { id: 1, data: '20/10/2025', servico: 'Corte de cabelo' },
          { id: 2, data: '10/10/2025', servico: 'Barba completa' },
        ],
      });
    }
  }

  render() {
    const { showLogin, showRegister, isLogged, user, historico, showHistorico } = this.state;

    return (
      <>
        <nav className="nav-main">
          <div className="logo">
            <img src={logo_nav} alt="Logo" className="logo-barbearia" />
            <h1 className="titulo-logo">
              Beard <br />Soft
            </h1>
          </div>

          <div className="itens-nav">
            <ul className="barra-nav">
              <li className="itens-lista-nav">Home</li>
              <li className="itens-lista-nav">Serviços</li>
              <li className="itens-lista-nav">Local</li>
              <li className="itens-lista-nav">Contato</li>
            </ul>
          </div>

          <div className="login">
            {!isLogged ? (
              <>
                <button className="btn-registro" onClick={this.toggleLogin}>
                  Login
                </button>
                <button className="btn-registro" onClick={this.toggleRegister}>
                  Register
                </button>
              </>
            ) : (
              <div className="user-area">
                <span className="nome-user">Olá, {user.nome.split(' ')[0]}!</span>
                <button className="btn-meus" onClick={this.toggleHistorico}>
                  Meus Agendamentos
                </button>
                <button className="btn-logout" onClick={this.handleLogout}>
                  Sair
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Modal Login */}
        {showLogin && (
          <div className="modal-overlay" onClick={this.closeModals}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h2>Login</h2>
              <form onSubmit={this.handleLogin}>
                <input type="text" placeholder="Email ou telefone" required />
                <input type="password" placeholder="Senha" required />
                <button type="submit">Entrar</button>
              </form>
            </div>
          </div>
        )}

        {/* Modal Register */}
        {showRegister && (
          <div className="modal-overlay" onClick={this.closeModals}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h2>Registrar</h2>
              <form>
                <input type="email" placeholder="Email" />
                <input type="text" placeholder="Número de telefone" />
                <input type="password" placeholder="Senha" />
                <button type="submit">Registrar</button>
              </form>
            </div>
          </div>
        )}

        {/* Modal Histórico */}
        {showHistorico && (
          <div className="modal-overlay" onClick={this.closeModals}>
            <div className="modal-historico" onClick={(e) => e.stopPropagation()}>
              <h2>Meus Agendamentos</h2>
              {historico.length > 0 ? (
                <ul>
                  {historico.map((item) => (
                    <li key={item.id}>
                      <strong>{item.data}</strong> — {item.servico}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Você ainda não possui agendamentos.</p>
              )}
              <button className="btn-fechar" onClick={this.toggleHistorico}>
                Fechar
              </button>
            </div>
          </div>
        )}
      </>
    );
  }
}

export default Navbar;
