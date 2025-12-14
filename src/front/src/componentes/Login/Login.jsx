import React, { useState } from 'react';
import { FaEnvelope, FaLock, FaArrowLeft } from 'react-icons/fa';
import './Login.css';
import logo from '../../assets/Gotaki-Branca.png';
import { authService } from '../../services/api'; // Importando a API real

function Login({ aoVoltar, aoLogar, aoClicarCadastrar }) {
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
      console.log("Login realizado:", response);

      // 2. SALVA O TOKEN E O USUÁRIO NO NAVEGADOR
      // Ajuste 'response.token' e 'response.usuario' conforme o retorno exato do seu backend
      if (response.token) {
        localStorage.setItem('token', response.token);
      }

      // Se o backend retornar o objeto usuario, salvamos ele também
      if (response.usuario) {
        localStorage.setItem('usuario', JSON.stringify(response.usuario));
      } else {
        // Fallback se o backend não retornar os dados do usuário no login
        // Cria um objeto temporário para não quebrar o perfil
        localStorage.setItem('usuario', JSON.stringify({ email: email, nome: "Usuário" }));
      }

      alert("Login realizado com sucesso!");

      // 3. Redireciona para a tela principal
      if (aoLogar) aoLogar();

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