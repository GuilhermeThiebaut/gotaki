import React, { useState, useEffect } from 'react';
import './PerfilUsuario.css';
import EditarPerfil from '../EditarPerfil/EditarPerfil.jsx';
import { authService } from '../../services/api';

// --- COMPONENTE DA GARRAFA (Mantido idêntico) ---
const GarrafaXP = ({ xpAtual, xpMaximo = 10 }) => {
    const nivel = Math.floor(xpAtual / xpMaximo) + 1;
    const xpDaGarrafa = xpAtual % xpMaximo;
    const porcentagem = Math.min((xpDaGarrafa / xpMaximo) * 100, 100);
    const alturaAgua = 135 - (0.9 * porcentagem);

    let frase = "Em busca da hidratação!";
    if (porcentagem > 20) frase = "Continue assim!";
    if (porcentagem > 50) frase = "Ótimo progresso!";
    if (porcentagem >= 90) frase = "Quase subindo de nível!";

    return (
        <div className="secao-hidratacao-container">
            <div className="secao-hidratacao-topo">
                <div className="garrafa-container">
                    <div className="badge-nivel">
                        <span className="label-lvl">LVL</span>
                        <span className="numero-lvl">{nivel}</span>
                    </div>
                    <svg viewBox="0 0 80 180" className="garrafa-svg">
                        <defs>
                            <clipPath id="formato-corpo-garrafa">
                                <path d="M20,45 C20,45 10,55 10,75 C10,95 15,105 15,120 C15,135 10,145 10,165 C10,175 15,180 40,180 C65,180 70,175 70,165 C70,145 65,135 65,120 C65,105 70,95 70,75 C70,55 60,45 60,45 L20,45 Z" />
                            </clipPath>
                        </defs>
                        <path d="M30,10 L50,10 L50,20 L60,20 C62,20 65,22 65,25 L60,45 L20,45 L15,25 C15,22 18,20 20,20 L30,20 L30,10 Z" fill="#222" />
                        <rect x="35" y="0" width="10" height="10" fill="#222" />
                        <path d="M20,45 C20,45 10,55 10,75 C10,95 15,105 15,120 C15,135 10,145 10,165 C10,175 15,180 40,180 C65,180 70,175 70,165 C70,145 65,135 65,120 C65,105 70,95 70,75 C70,55 60,45 60,45 L20,45 Z" fill="white" stroke="#333" strokeWidth="2" />
                        <g clipPath="url(#formato-corpo-garrafa)">
                            <rect x="0" y={alturaAgua} width="80" height="180" fill="#80D8FF" style={{ transition: 'y 1s ease-in-out' }} />
                        </g>
                        <line x1="10" y1={alturaAgua} x2="70" y2={alturaAgua} stroke="#4FC3F7" strokeWidth="2" style={{ transition: 'y 1s ease-in-out' }} />
                    </svg>
                </div>
                <div className="balao-texto-container">
                    <div className="conteudo-balao">
                        <p className="msg-hidratacao-titulo">{frase}</p>
                        <p className="msg-hidratacao-subtitulo">Continue assim!</p>
                    </div>
                </div>
            </div>
            <p className="aviso-hidratacao-externo">*Ganhe XP para encher a garrafa! ({xpDaGarrafa}/{xpMaximo})</p>
        </div>
    );
};

// --- COMPONENTE CARROSSEL (Atualizado com Clique) ---
const CarrosselFontes = ({ titulo, listaFontes, aoClicarItem }) => (
    <div className="secao-carrossel">
        <h3 className="titulo-secao">{titulo}</h3>
        <div className="carrossel">
            <button className="carrossel-seta esquerda">{'<'}</button>
            <div className="carrossel-conteudo">
                {listaFontes && listaFontes.length > 0 ? (
                    listaFontes.map((fonte, index) => (
                        <div
                            key={index}
                            className="item-fonte"
                            // ADICIONADO: Ao clicar, chama a função do pai passando a fonte
                            onClick={() => aoClicarItem && aoClicarItem(fonte)}
                            style={{ cursor: 'pointer' }}
                        >
                            <img
                                // Tenta usar mapaUrl, se não tiver usa imagem, se não tiver usa placeholder
                                src={fonte.mapaUrl || fonte.imagem || "https://placehold.co/120x80/003366/FFF?text=Fonte"}
                                alt="Fonte"
                                className="mapa-miniatura"
                                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/120x80/003366/FFF?text=Erro"; }}
                            />
                            <p className="distancia-fonte">{fonte.distancia || "Ver Detalhes"}</p>

                            {/* Nome da fonte para identificar melhor */}
                            <p style={{ fontSize: '0.7rem', color: 'white', margin: '2px 0', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', maxWidth: '100px' }}>
                                {fonte.nome}
                            </p>

                            <button className="ver-todos-btn">ver</button>
                        </div>
                    ))
                ) : (
                    <p style={{ color: 'white', padding: '20px', fontSize: '0.9rem' }}>
                        Nenhuma fonte encontrada.
                    </p>
                )}
            </div>
            <button className="carrossel-seta direita">{'>'}</button>
        </div>
    </div>
);

// --- COMPONENTE PRINCIPAL ---
// Recebe as props novas: aoClicarFonte (para navegação)
const PerfilUsuario = ({ fontesVisitadas = [], fontesFavoritas = [], aoVoltar, aoSair, aoClicarFonte }) => {

    const [dadosPerfil, setDadosPerfil] = useState({
        nome: "Carregando...", email: "...", cidade: "", estado: "", avatarUrl: null
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [mensagemUsuario, setMensagemUsuario] = useState('');

    useEffect(() => {
        const carregarDados = async () => {
            try {
                const usuarioSalvo = JSON.parse(localStorage.getItem('usuario_logado'));
                if (usuarioSalvo && (usuarioSalvo.id || usuarioSalvo.ID)) {
                    const id = usuarioSalvo.id || usuarioSalvo.ID;
                    const dadosFrescos = await authService.getUserById(id);
                    setDadosPerfil(dadosFrescos);
                } else {
                    setDadosPerfil({ nome: "Visitante", email: "Faça login" });
                }
            } catch (error) {
                console.error("Erro ao carregar perfil:", error);
                setDadosPerfil({ nome: "Erro ao carregar", email: "-" });
            }
        };
        carregarDados();
    }, []);

    const handleSalvarEFechar = async () => {
        setIsModalOpen(false);
        // Recarrega dados...
        const usuarioSalvo = JSON.parse(localStorage.getItem('usuario_logado'));
        if (usuarioSalvo) {
            const dadosFrescos = await authService.getUserById(usuarioSalvo.id || usuarioSalvo.ID);
            setDadosPerfil(dadosFrescos);
        }
    };

    const handleEnviarMensagem = () => {
        if (!mensagemUsuario.trim()) return alert('Digite uma mensagem.');
        alert("Mensagem enviada com sucesso!");
        setMensagemUsuario('');
    };

    const getAvatarUrl = () => {
        if (dadosPerfil.avatarUrl) {
            if (dadosPerfil.avatarUrl.startsWith('http')) return dadosPerfil.avatarUrl;
            return `https://gotaki-api-prod-d6hhfvgag2b3eye0.canadacentral-01.azurewebsites.net${dadosPerfil.avatarUrl}`;
        }
        const nome = dadosPerfil.nome || "User";
        return `https://ui-avatars.com/api/?name=${encodeURIComponent(nome)}&background=random&color=fff&size=150`;
    };

    const xpTotal = (fontesVisitadas?.length || 0) + (fontesFavoritas?.length || 0);

    return (
        <div className="pagina-mobile perfil-container">
            <div className="perfil-cabecalho">
                <img src={getAvatarUrl()} alt="Avatar" className="perfil-avatar" onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150x150?text=Foto" }} />
                <h1 className="nome-usuario">{dadosPerfil.nome}</h1>
                <div className="perfil-info-linha">
                    <span className="icone">📧</span><p>{dadosPerfil.email}</p>
                </div>
                <div className="perfil-info-linha">
                    <span className="icone">🏢</span><p>{dadosPerfil.cidade ? `${dadosPerfil.cidade} - ${dadosPerfil.estado}` : "Localização não definida"}</p>
                </div>
                <button className="botao-editar" onClick={() => setIsModalOpen(true)}>Editar informações</button>
            </div>

            {/* BOTÃO VOLTAR AO MAPA AGORA FUNCIONA (se aoVoltar for passado) */}
            <button className="botao-mapa" onClick={aoVoltar}>
                Voltar ao Mapa
            </button>

            {/* CARROSSEIS AGORA CLICÁVEIS */}
            <CarrosselFontes
                titulo="Fontes visitadas recentemente"
                listaFontes={fontesVisitadas}
                aoClicarItem={aoClicarFonte}
            />

            <CarrosselFontes
                titulo="Fontes favoritas"
                listaFontes={fontesFavoritas}
                aoClicarItem={aoClicarFonte}
            />

            <GarrafaXP xpAtual={xpTotal} xpMaximo={10} />

            <div className="secao-mensagem">
                <p className="titulo-mensagem">Envie sua mensagem</p>
                <textarea className="campo-mensagem" value={mensagemUsuario} onChange={(e) => setMensagemUsuario(e.target.value)} placeholder="Escreva seu feedback aqui..." rows="4" />
                <button className="botao-enviar" onClick={handleEnviarMensagem}>Enviar</button>
            </div>

            <button className="botao-sair-perfil" onClick={() => { if (window.confirm("Deseja realmente sair?")) aoSair && aoSair(); }}>
                Sair da conta
            </button>

            <div className="footer-copyright">© Copyright 2025</div>

            {isModalOpen && <EditarPerfil perfilAtual={dadosPerfil} onFechar={() => setIsModalOpen(false)} onSalvar={handleSalvarEFechar} />}
        </div>
    );
};

export default PerfilUsuario;