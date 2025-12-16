import React from 'react';
import './TelaPrincipal.css';
import Mapa from '../Mapa/Mapa.jsx';
import { FaSearch, FaUserCircle, FaMapMarkerAlt, FaHeart, FaPlusCircle } from 'react-icons/fa';

// --- MOCKUP DE DADOS (Mantido) ---
const FONTES_MOCK = [
    { id: 1, nome: "Fonte da Praça da Liberdade", latitude: -19.9320, longitude: -43.9380, status: "Disponível", tipo: "Bebedouro", descricao: "Água gelada perto do coreto." },
    { id: 2, nome: "Bebedouro do Parque Municipal", latitude: -19.9240, longitude: -43.9350, status: "Manutenção", tipo: "Torneira", descricao: "Temporariamente sem água." },
    { id: 3, nome: "Fonte da Savassi", latitude: -19.9400, longitude: -43.9330, status: "Disponível", tipo: "Bebedouro Pet", descricao: "Bebedouro adaptado para animais." },
    { id: 4, nome: "Mercado Central", latitude: -19.9230, longitude: -43.9420, status: "Disponível", tipo: "Bebedouro", descricao: "Próximo à entrada da Av. Amazonas." }
];

// ADICIONADO: Recebendo as novas funções de navegação
const TelaPrincipal = ({ usuario, aoClicarPerfil, aoClicarDetalhes, aoClicarNovaFonte, aoClicarFavoritos }) => {

    const nomeExibicao = usuario?.nome ? usuario.nome.split(' ')[0] : 'Visitante';

    return (
        <div className="principal-container">

            {/* Header Azul */}
            <header className="header-azul">
                <div className="header-content">
                    <div className="texto-saudacao">
                        <span>Olá,</span>
                        <h2>{nomeExibicao}</h2>
                    </div>
                    <button className="btn-perfil-header" onClick={aoClicarPerfil}>
                        {usuario?.avatarUrl ? (
                            <img src={usuario.avatarUrl} alt="Perfil" className="img-avatar" />
                        ) : (
                            <FaUserCircle size={48} />
                        )}
                    </button>
                </div>
            </header>

            {/* Busca */}
            <div className="container-busca">
                <div className="barra-busca">
                    <FaSearch color="#999" />
                    <input type="text" placeholder="Buscar por endereço..." />
                </div>
            </div>

            {/* --- BARRA DE ATALHOS ATUALIZADA --- */}
            <div className="atalhos-scroll">

                {/* 1. Nova Fonte (Primeiro e Destaque) - Funcional */}
                <button className="chip-atalho destaque" onClick={aoClicarNovaFonte}>
                    <FaPlusCircle /> Nova Fonte
                </button>

                {/* 2. Próximos (Ativo por padrão visualmente) */}
                <button className="chip-atalho ativo">
                    <FaMapMarkerAlt /> Próximos
                </button>

                {/* 3. Favoritos - Leva ao Perfil */}
                <button className="chip-atalho" onClick={aoClicarFavoritos}>
                    <FaHeart /> Favoritos
                </button>

                {/* Botão "Listar Todas" foi removido conforme pedido */}
            </div>

            <div className="padding-lateral">
                {/* Mapa Widget */}
                <section className="secao-mapa">
                    <div className="titulo-secao">
                        <h3>No seu raio</h3>
                    </div>

                    <div className="mapa-widget-wrapper">
                        <Mapa
                            modoCadastro={false}
                            fontes={FONTES_MOCK}
                            aoClicarDetalhes={aoClicarDetalhes}
                        />
                        <div className="mapa-overlay-hint">Toque para explorar</div>
                    </div>
                </section>

                {/* Lista de Fontes */}
                <section className="secao-lista">
                    <h3>Sugestões para você</h3>

                    {FONTES_MOCK.map((fonte) => (
                        <div
                            className="card-fonte organic-card"
                            key={fonte.id}
                            onClick={() => aoClicarDetalhes(fonte)}
                        >
                            <div className={`icone-gota-bg ${fonte.status === 'Manutenção' ? 'warning' : 'info'}`}>
                                💧
                            </div>
                            <div className="info-fonte">
                                <strong>{fonte.nome}</strong>
                                <span className="badge-tipo">{fonte.tipo}</span>
                                <span className="texto-status">• {fonte.status}</span>
                            </div>
                            <div className="btn-ir-detalhe">
                                ›
                            </div>
                        </div>
                    ))}
                </section>

                <div style={{ height: '80px' }}></div>
            </div>
        </div>
    );
};

export default TelaPrincipal;