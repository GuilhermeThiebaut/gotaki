import React, { useState } from 'react';
import './App.css';

// Telas
import Home from './componentes/Home/Home.jsx';
import TelaPrincipal from './componentes/TelaPrincipal/TelaPrincipal.jsx';
import CadastroFonte from './componentes/CadastroFonte/CadastroFonte.jsx';
import PainelAdmin from './componentes/PainelAdmin/PainelAdmin.jsx';
import Login from './componentes/Login/Login.jsx';
import Mapa from './componentes/Mapa/Mapa.jsx';
import Cadastro from './componentes/Cadastro/Cadastro.jsx'; 
import PerfilUsuario from './componentes/PerfilUsuario/PerfilUsuario.jsx';
import EditarPerfil from './componentes/EditarPerfil/EditarPerfil.jsx';
import DenunciarFonte from './componentes/DenunciarFonte/DenunciarFonte.jsx'; // ACRESCENTADO

// Ícones
import { FaHome, FaMapMarkedAlt, FaPlus, FaUser, FaArrowLeft, FaShieldAlt, FaExclamationTriangle } from 'react-icons/fa';

// --- ACRESCENTADO: DADOS DE TESTE (Necessário para Perfil e Denúncia) ---
const DADOS_PERFIL_TESTE = {
    id: 92,
    nome: "Mariana Alves Ferreira",
    email: "mariana.ferreira92@gmail.com",
    localizacao: "Contagem - MG",
    avatarUrl: "https://via.placeholder.com/100/A0A0A0/FFFFFF?text=MA",
    estado: 'MG',
    cidade: 'Contagem',
};

const FONTES_TESTE = [
    { mapaUrl: "https://via.placeholder.com/80?text=V1", distancia: "06 km", id: 1, nome: "Fonte da Praça Central" },
    { mapaUrl: "https://via.placeholder.com/80?text=V2", distancia: "8.9 km", id: 2, nome: "Bebedouro do Parque" },
    { mapaUrl: "https://via.placeholder.com/80?text=V3", distancia: "583 km", id: 3, nome: "Fonte da Savassi" },
]; 
// -----------------------------------------------------------------------------

function App() {
    // ESTADO ORIGINAL
    const [telaAtual, setTelaAtual] = useState('landing'); 
    
    // ACRESCENTADO: Estado para gerenciar os dados do perfil (necessário para o PerfilUsuario)
    const [dadosPerfil, setDadosPerfil] = useState(DADOS_PERFIL_TESTE);

    // Menu inferior aparece apenas nas telas internas do sistema
    // ATUALIZADO: Inclui 'perfilusuario' e 'denuncia' no menu
    const menuVisivel = ['principal', 'mapa', 'cadastro', 'perfilusuario', 'perfil', 'denuncia'].includes(telaAtual);

    // ACRESCENTADO: Funções de navegação e atualização para o Perfil
    const irParaEdicao = () => setTelaAtual('perfil_edicao');
    
    const salvarEVoltarPerfil = (novosDados) => {
        setDadosPerfil(prevDados => ({ ...prevDados, ...novosDados })); 
        setTelaAtual('perfilusuario');
    };


    const renderizarTela = () => {
        switch (telaAtual) {
            case 'landing':
                return <Home
                    aoClicarEntrar={() => setTelaAtual('principal')}
                    aoClicarLogin={() => setTelaAtual('login')}
                />;

            case 'login':
                return <Login
                    aoLogar={() => setTelaAtual('principal')}
                    aoVoltar={() => setTelaAtual('landing')}
                    aoClicarCadastrar={() => setTelaAtual('cadastro_usuario')}
                />;

            case 'cadastro_usuario':
                return <Cadastro aoVoltar={() => setTelaAtual('login')} />;

            case 'principal':
                // CORREÇÃO: Removemos aoClicarDenuncia daqui, pois o botão foi para o menu inferior
                return <TelaPrincipal 
                    aoClicarMapa={() => setTelaAtual('mapa')} 
                    aoClicarPerfil={() => setTelaAtual('perfilusuario')} 
                />;

            case 'mapa':
                return (
                    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                        <button
                            onClick={() => setTelaAtual('principal')}
                            style={{
                                position: 'absolute', top: '20px', left: '20px', zIndex: 10,
                                background: 'white', border: 'none', borderRadius: '50%',
                                width: '40px', height: '40px', boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
                            }}
                        >
                            <FaArrowLeft color="#002244" />
                        </button>
                        <Mapa modoCadastro={true} />
                    </div>
                );

            case 'cadastro':
                return <CadastroFonte aoVoltar={() => setTelaAtual('principal')} />;
            
            // --- ACRESCENTADO: TELA DE DENÚNCIA ---
            case 'denuncia': 
                return <DenunciarFonte 
                      // Passamos dados da primeira fonte de teste para o formulário
                      fonteId={FONTES_TESTE[0].id} 
                      fonteNome={FONTES_TESTE[0].nome} 
                      aoVoltar={() => setTelaAtual('principal')}
                    />;

            case 'perfilusuario':
                return <PerfilUsuario 
                    perfil={dadosPerfil}
                    fontesVisitadas={FONTES_TESTE}
                    fontesFavoritas={FONTES_TESTE}
                    onEditar={irParaEdicao} 
                />;

            case 'perfil_edicao':
                return (
                    <>
                        <PerfilUsuario 
                            perfil={dadosPerfil}
                            fontesVisitadas={FONTES_TESTE}
                            fontesFavoritas={FONTES_TESTE}
                            onEditar={irParaEdicao} 
                        />
                        <EditarPerfil
                            perfilAtual={dadosPerfil}
                            onSalvar={salvarEVoltarPerfil} 
                            onFechar={() => setTelaAtual('perfilusuario')} 
                        />
                    </>
                );

            case 'perfil': 
                return <PainelAdmin aoVoltar={() => setTelaAtual('principal')} />; 
            
            default:
                return <Home />;
        }
    };

    return (
        <div className="app-container">
            <div className="conteudo-scroll">
                {renderizarTela()}
            </div>

            {/* Menu de Navegação Inferior */}
            {menuVisivel && (
                <nav className="bottom-nav">
                    {/* Botões originais */}
                    <button
                        className={`nav-btn ${telaAtual === 'principal' ? 'active' : ''}`}
                        onClick={() => setTelaAtual('principal')}
                    >
                        <FaHome size={20} />
                        Início
                    </button>

                    <button
                        className={`nav-btn ${telaAtual === 'mapa' ? 'active' : ''}`}
                        onClick={() => setTelaAtual('mapa')}
                    >
                        <FaMapMarkedAlt size={20} />
                        Mapa
                    </button>

                    <button
                        className="nav-btn-central"
                        onClick={() => setTelaAtual('cadastro')}
                    >
                        <FaPlus size={20} />
                    </button>

                    {/* Botão Perfil do Usuário */}
                    <button
                        className={`nav-btn ${telaAtual === 'perfilusuario' || telaAtual === 'perfil_edicao' ? 'active' : ''}`}
                        onClick={() => setTelaAtual('perfilusuario')}
                    >
                        <FaUser size={20} />
                        Perfil
                    </button>
                    
                    {/* ACRESCENTADO: Botão de Denúncia (Ao lado de Admin) */}
                    <button
                        className={`nav-btn ${telaAtual === 'denuncia' ? 'active' : ''}`}
                        onClick={() => setTelaAtual('denuncia')}
                    >
                        <FaExclamationTriangle size={20} color="#FFD700" />
                        Denúncia
                    </button>


                    {/* Botão Admin */}
                    <button
                        className={`nav-btn ${telaAtual === 'perfil' ? 'active' : ''}`}
                        onClick={() => setTelaAtual('perfil')}
                    >
                        <FaShieldAlt size={20} />
                        Admin
                    </button>
                </nav>
            )}
        </div>
    );
}

export default App;