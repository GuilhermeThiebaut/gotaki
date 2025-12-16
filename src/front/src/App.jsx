import React, { useState, useEffect } from 'react';
import './App.css';

// Telas
import Home from './componentes/Home/Home.jsx';
import TelaPrincipal from './componentes/TelaPrincipal/TelaPrincipal.jsx';
import CadastroFonte from './componentes/CadastroFonte/CadastroFonte.jsx';
import PainelAdmin from './componentes/PainelAdmin/PainelAdmin.jsx';
import Login from './componentes/Login/Login.jsx';
import Cadastro from './componentes/Cadastro/Cadastro.jsx';
import PerfilUsuario from './componentes/PerfilUsuario/PerfilUsuario.jsx';
import EditarPerfil from './componentes/EditarPerfil/EditarPerfil.jsx';
import DenunciarFonte from './componentes/DenunciarFonte/DenunciarFonte.jsx';
import DetalhesFonte from './componentes/DetalhesFonte/DetalhesFonte.jsx';

// Ícones
import { FaHome, FaPlus, FaUser, FaShieldAlt, FaExclamationTriangle, FaCloud } from 'react-icons/fa';

// --- DADOS DE TESTE (Fallback) ---
const DADOS_PERFIL_TESTE = {
    id: 92,
    nome: "Visitante",
    email: "visitante@gotaki.com",
    localizacao: "Contagem - MG",
    avatarUrl: null,
    estado: 'MG',
    cidade: 'Contagem',
};

const FONTES_TESTE = [
    { mapaUrl: "https://via.placeholder.com/80?text=V1", distancia: "06 km", id: 1, nome: "Fonte da Praça Central" },
    { mapaUrl: "https://via.placeholder.com/80?text=V2", distancia: "8.9 km", id: 2, nome: "Bebedouro do Parque" },
    { mapaUrl: "https://via.placeholder.com/80?text=V3", distancia: "583 km", id: 3, nome: "Fonte da Savassi" },
];

function App() {
    // ESTADO DE NAVEGAÇÃO
    const [telaAtual, setTelaAtual] = useState('landing');

    // ESTADO DO USUÁRIO
    const [usuario, setUsuario] = useState(null);

    // ESTADO DA FONTE SELECIONADA
    const [fonteSelecionada, setFonteSelecionada] = useState(null);

    // 1. NOVO: ESTADO DE FAVORITOS (Inicia lendo do LocalStorage se existir)
    const [favoritos, setFavoritos] = useState(() => {
        const salvos = localStorage.getItem('favoritos_usuario');
        return salvos ? JSON.parse(salvos) : [];
    });

    // ESTADO CONEXÃO AZURE
    const [statusBackend, setStatusBackend] = useState('Conectando ao Azure...');
    const [corStatus, setCorStatus] = useState('#f0ad4e');

    // --- EFEITOS ---

    // Salva favoritos no LocalStorage sempre que mudar
    useEffect(() => {
        localStorage.setItem('favoritos_usuario', JSON.stringify(favoritos));
    }, [favoritos]);

    // Inicialização (Login e Backend)
    useEffect(() => {
        const apiUrl = 'https://gotaki-api-prod-d6hhfvgag2b3eye0.canadacentral-01.azurewebsites.net';
        fetch(`${apiUrl}/`)
            .then(res => res.text())
            .then(texto => {
                setStatusBackend(`Online: ${texto}`);
                setCorStatus('#28a745');
            })
            .catch(err => {
                console.error("Erro Azure:", err);
                setStatusBackend('Backend Offline ou Bloqueado');
                setCorStatus('#dc3545');
            });

        const usuarioSalvo = localStorage.getItem('usuario_logado');
        const token = localStorage.getItem('token');

        if (usuarioSalvo && token) {
            setUsuario(JSON.parse(usuarioSalvo));
            setTelaAtual('principal');
        }
    }, []);

    // --- LÓGICA DE FAVORITAR ---
    const handleToggleFavorito = (fonte) => {
        if (!fonte) return;

        // Verifica se já existe na lista
        const existe = favoritos.find(f => f.id === fonte.id);

        if (existe) {
            // Remove
            setFavoritos(favoritos.filter(f => f.id !== fonte.id));
        } else {
            // Adiciona (Garantindo que tenha propriedades mínimas para exibir no perfil)
            const novaFavorita = {
                ...fonte,
                // Garante compatibilidade visual com o componente de card do perfil
                mapaUrl: fonte.imagem || "https://placehold.co/80?text=Fonte",
                distancia: fonte.distancia || "Salvo"
            };
            setFavoritos([...favoritos, novaFavorita]);
        }
    };

    // --- FUNÇÕES DE AUTENTICAÇÃO ---
    const handleLoginSucesso = (dadosUsuario) => {
        setUsuario(dadosUsuario);
        localStorage.setItem('usuario_logado', JSON.stringify(dadosUsuario));
        setTelaAtual('principal');
    };

    const handleLogout = () => {
        localStorage.removeItem('usuario_logado');
        localStorage.removeItem('token');
        setUsuario(null);
        setTelaAtual('login');
    };

    const salvarEVoltarPerfil = (novosDados) => {
        const usuarioAtualizado = { ...usuario, ...novosDados };
        setUsuario(usuarioAtualizado);
        localStorage.setItem('usuario_logado', JSON.stringify(usuarioAtualizado));
        setTelaAtual('perfilusuario');
    };

    const menuVisivel = ['principal', 'cadastro', 'perfilusuario', 'perfil', 'denuncia'].includes(telaAtual);
    const irParaEdicao = () => setTelaAtual('perfil_edicao');

    const renderizarTela = () => {
        switch (telaAtual) {
            case 'landing':
                return <Home aoClicarEntrar={() => setTelaAtual('principal')} aoClicarLogin={() => setTelaAtual('login')} />;

            case 'login':
                return <Login onLoginSucesso={handleLoginSucesso} aoVoltar={() => setTelaAtual('landing')} aoClicarCadastrar={() => setTelaAtual('cadastro_usuario')} />;

            case 'cadastro_usuario':
                return <Cadastro aoVoltar={() => setTelaAtual('login')} />;

            case 'principal':
                return <TelaPrincipal
                    usuario={usuario || DADOS_PERFIL_TESTE}
                    // Navegação do Mapa e Lista
                    aoClicarDetalhes={(fonte) => {
                        setFonteSelecionada(fonte);
                        setTelaAtual('detalhes');
                    }}
                    // Botão Perfil (Header)
                    aoClicarPerfil={() => setTelaAtual('perfilusuario')}

                    // 2. NOVOS BOTÕES DE NAVEGAÇÃO DA HOME
                    aoClicarNovaFonte={() => setTelaAtual('cadastro')} // Botão 1: Nova Fonte
                    aoClicarFavoritos={() => setTelaAtual('perfilusuario')} // Botão 2: Vai para perfil (onde ficam os favs)
                />;

            case 'detalhes':
                // Verifica se a fonte atual é favorita
                const isFonteFavorita = fonteSelecionada ? favoritos.some(f => f.id === fonteSelecionada.id) : false;

                return (
                    <DetalhesFonte
                        fonte={fonteSelecionada}
                        aoVoltar={() => setTelaAtual('principal')}

                        // 3. Passa o status e a função para o botão de coração
                        isFavorita={isFonteFavorita}
                        onToggleFavorito={() => handleToggleFavorito(fonteSelecionada)}
                    />
                );

            case 'cadastro':
                return <CadastroFonte aoVoltar={() => setTelaAtual('principal')} />;

            case 'denuncia':
                return <DenunciarFonte fonteId={FONTES_TESTE[0].id} fonteNome="Fonte" aoVoltar={() => setTelaAtual('principal')} />;

            case 'perfilusuario':
                return <PerfilUsuario
                    perfil={usuario || DADOS_PERFIL_TESTE}
                    fontesVisitadas={FONTES_TESTE} // Histórico (mock por enquanto)
                    fontesFavoritas={favoritos} // 4. Exibe a lista REAL de favoritos
                    onEditar={irParaEdicao}
                    aoSair={handleLogout}

                    // --- CORREÇÃO AQUI: Funções de navegação do perfil ---
                    aoVoltar={() => setTelaAtual('principal')}
                    aoClicarFonte={(fonte) => {
                        setFonteSelecionada(fonte);
                        setTelaAtual('detalhes');
                    }}
                // -----------------------------------------------------
                />;

            case 'perfil_edicao':
                return (
                    <>
                        <PerfilUsuario perfil={usuario || DADOS_PERFIL_TESTE} fontesFavoritas={favoritos} onEditar={irParaEdicao} />
                        <EditarPerfil perfilAtual={usuario || DADOS_PERFIL_TESTE} onSalvar={salvarEVoltarPerfil} onFechar={() => setTelaAtual('perfilusuario')} />
                    </>
                );

            case 'perfil': // Painel Admin
                return <PainelAdmin aoVoltar={() => setTelaAtual('principal')} />;

            default:
                return <Home />;
        }
    };

    return (
        <div className="app-container">
            <div style={{ backgroundColor: corStatus, color: 'white', fontSize: '0.8rem', padding: '5px', textAlign: 'center', display: 'flex', justifyContent: 'center', gap: '8px' }}>
                <FaCloud /> {statusBackend}
            </div>

            <div className="conteudo-scroll">
                {renderizarTela()}
            </div>

            {menuVisivel && (
                <nav className="bottom-nav">
                    <button className={`nav-btn ${telaAtual === 'principal' ? 'active' : ''}`} onClick={() => setTelaAtual('principal')}>
                        <FaHome size={20} /> Início
                    </button>
                    <button className="nav-btn-central" onClick={() => setTelaAtual('cadastro')}>
                        <FaPlus size={20} />
                    </button>
                    <button className={`nav-btn ${telaAtual === 'perfilusuario' ? 'active' : ''}`} onClick={() => setTelaAtual('perfilusuario')}>
                        <FaUser size={20} /> Perfil
                    </button>
                    <button className={`nav-btn ${telaAtual === 'denuncia' ? 'active' : ''}`} onClick={() => setTelaAtual('denuncia')}>
                        <FaExclamationTriangle size={20} color="#FFD700" /> Denúncia
                    </button>
                    <button className={`nav-btn ${telaAtual === 'perfil' ? 'active' : ''}`} onClick={() => setTelaAtual('perfil')}>
                        <FaShieldAlt size={20} /> Admin
                    </button>
                </nav>
            )}
        </div>
    );
}

export default App;