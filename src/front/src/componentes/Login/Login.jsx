import React, { useState } from 'react';
import { FaEnvelope, FaLock, FaArrowLeft } from 'react-icons/fa';
import './Login.css';
import logo from '../../assets/Gotaki-Branca.png';
import { authService } from '../../services/api'; // Importando a API real

// RECEBE onLoginSucesso (do App.jsx) no lugar de aoLogar
function Login({ aoVoltar, onLoginSucesso, aoClicarCadastrar }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [lembrar, setLembrar] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // 1. Chama a API real
      const response = await authService.login(email, senha);

      // 2. AVISA O APP.JSX QUE O LOGIN FUNCIONOU!
      // Passamos os dados do usuário para cima. O App.jsx vai salvar no localStorage e trocar a tela.
      if (onLoginSucesso) {
        // response.usuario é o objeto do usuário, ou response se vier direto
        onLoginSucesso(response.usuario || response);
      }

    } catch (err) {
      console.error(err);
      setError(err.message || "Falha ao realizar login. Verifique suas credenciais.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pagina-mobile login-container" style={{ position: 'relative' }}>

      {/* Botão Voltar */}
      <div
        onClick={aoVoltar}
        style={{
          position: 'absolute', top: '20px', left: '20px',
          cursor: 'pointer', zIndex: 10, color: 'white', padding: '10px'
        }}
      >
        <FaArrowLeft size={24} />
      </div>

      <div className="logo-area">
        <img src={logo} alt="Logo GoTaki" className="logo" />
      </div>

      <div className="login-card">
        <form onSubmit={handleLogin}>
          <div className="input-group-line">
            <FaEnvelope className="icon" />
            <input
              type="email" placeholder="email"
              value={email} onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group-line">
            <FaLock className="icon" />
            <input
              type="password" placeholder="senha"
              value={senha} onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="options-row">
            <label className="checkbox-container">
              <input
                type="checkbox" checked={lembrar}
                onChange={(e) => setLembrar(e.target.checked)}
              />
              Lembrar de mim
            </label>
            <span className="forgot-pass">Esqueceu a senha?</span>
          </div>

          <div className="btn-overlap-container">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'CARREGANDO...' : 'LOGIN'}
            </button>
          </div>
        </form>
      </div>

      {/* Botão Cadastre-se */}
      <button className="btn-secondary" onClick={aoClicarCadastrar}>
        CADASTRE-SE
      </button>

      <footer className="footer">
        <p>© Copyright 2025</p>
      </footer>
    </div>
  );
}

export default Login;