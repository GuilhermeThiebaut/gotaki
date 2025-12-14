import React, { useState } from 'react';
import { FaEnvelope, FaLock, FaUser, FaBuilding, FaEye, FaEyeSlash, FaPen, FaArrowLeft } from 'react-icons/fa';
import './Cadastro.css';
import logo from '../../assets/Gotaki-Branca.png';
import { authService } from '../../services/api';

// Lista de Estados para o Select
const ESTADOS_BRASIL = [
  { sigla: 'AC', nome: 'Acre' },
  { sigla: 'AL', nome: 'Alagoas' },
  { sigla: 'AP', nome: 'Amapá' },
  { sigla: 'AM', nome: 'Amazonas' },
  { sigla: 'BA', nome: 'Bahia' },
  { sigla: 'CE', nome: 'Ceará' },
  { sigla: 'DF', nome: 'Distrito Federal' },
  { sigla: 'ES', nome: 'Espírito Santo' },
  { sigla: 'GO', nome: 'Goiás' },
  { sigla: 'MA', nome: 'Maranhão' },
  { sigla: 'MT', nome: 'Mato Grosso' },
  { sigla: 'MS', nome: 'Mato Grosso do Sul' },
  { sigla: 'MG', nome: 'Minas Gerais' },
  { sigla: 'PA', nome: 'Pará' },
  { sigla: 'PB', nome: 'Paraíba' },
  { sigla: 'PR', nome: 'Paraná' },
  { sigla: 'PE', nome: 'Pernambuco' },
  { sigla: 'PI', nome: 'Piauí' },
  { sigla: 'RJ', nome: 'Rio de Janeiro' },
  { sigla: 'RN', nome: 'Rio Grande do Norte' },
  { sigla: 'RS', nome: 'Rio Grande do Sul' },
  { sigla: 'RO', nome: 'Rondônia' },
  { sigla: 'RR', nome: 'Roraima' },
  { sigla: 'SC', nome: 'Santa Catarina' },
  { sigla: 'SP', nome: 'São Paulo' },
  { sigla: 'SE', nome: 'Sergipe' },
  { sigla: 'TO', nome: 'Tocantins' }
];

function Cadastro({ aoVoltar }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [estado, setEstado] = useState(''); // Agora vai guardar a SIGLA (ex: 'MG')
  const [cidade, setCidade] = useState('');

  const [showSenha, setShowSenha] = useState(false);
  const [showConfirma, setShowConfirma] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCadastro = async (e) => {
    e.preventDefault();
    setError('');

    if (senha !== confirmaSenha) {
      setError("As senhas não coincidem.");
      return;
    }

    if (senha.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres (ex: Senha@123).");
      return;
    }

    if (!estado) {
      setError("Selecione um estado.");
      return;
    }

    setLoading(true);

    try {
      // O backend espera 'estado' com 2 letras. O select garante isso.
      const userData = { nome, email, senha, estado, cidade };

      const response = await authService.register(userData);

      console.log("Cadastro com sucesso:", response);
      alert("Cadastro realizado! Faça login para continuar.");
      if (aoVoltar) aoVoltar();

    } catch (err) {
      console.error(err);
      setError(err.message || "Erro ao realizar cadastro.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pagina-mobile cadastro-container" style={{ position: 'relative' }}>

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

      <div className="cadastro-card">
        <div className="avatar-section">
          <div className="avatar-circle">
            <FaUser className="avatar-icon" />
            <div className="avatar-edit-icon"><FaPen /></div>
          </div>
        </div>

        <form onSubmit={handleCadastro}>

          <div className="input-group-line">
            <FaUser className="icon" />
            <input
              type="text" placeholder="Nome Completo"
              value={nome} onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

          <div className="input-group-line">
            <FaEnvelope className="icon" />
            <input
              type="email" placeholder="E-mail"
              value={email} onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group-line">
            <FaLock className="icon" />
            <input
              type={showSenha ? "text" : "password"} placeholder="Senha (Min 6 carac.)"
              value={senha} onChange={(e) => setSenha(e.target.value)}
              required
            />
            <span className="eye-toggle" onClick={() => setShowSenha(!showSenha)}>
              {showSenha ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div className="input-group-line">
            <FaLock className="icon" />
            <input
              type={showConfirma ? "text" : "password"} placeholder="Confirme a Senha"
              value={confirmaSenha} onChange={(e) => setConfirmaSenha(e.target.value)}
              required
            />
            <span className="eye-toggle" onClick={() => setShowConfirma(!showConfirma)}>
              {showConfirma ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* --- SELECT DE ESTADO (CORREÇÃO DO ERRO) --- */}
          <div className="input-group-line">
            <FaBuilding className="icon" />
            <select
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              required
              className="select-estado" // Classe nova para estilizar
            >
              <option value="" disabled>Selecione o Estado</option>
              {ESTADOS_BRASIL.map((uf) => (
                <option key={uf.sigla} value={uf.sigla} style={{ color: 'black' }}>
                  {uf.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="input-group-line">
            <FaBuilding className="icon" />
            <input
              type="text" placeholder="Cidade"
              value={cidade} onChange={(e) => setCidade(e.target.value)}
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="btn-overlap-container">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'ENVIANDO...' : 'CADASTRE-SE'}
            </button>
          </div>

        </form>
      </div>

      <button className="btn-secondary btn-voltar" onClick={aoVoltar}>VOLTAR</button>

      <footer className="footer">
        <p>© Copyright 2025</p>
      </footer>
    </div>
  );
}

export default Cadastro;