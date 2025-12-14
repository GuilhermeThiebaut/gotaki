import React from 'react';
import './TelaPrincipal.css';
import Mapa from '../Mapa/Mapa.jsx';
import { FaSearch, FaUserCircle } from 'react-icons/fa';

// --- MOCKUP DE DADOS (FONTES) ---
const FONTES_MOCK = [
    {
        id: 1,
        nome: "Fonte da Praça da Liberdade",
        latitude: -19.9320,
        longitude: -43.9380,
        status: "Disponível",
        tipo: "Bebedouro",
        descricao: "Água gelada perto do coreto."
    },
    {
        id: 2,
        nome: "Bebedouro do Parque Municipal",
        latitude: -19.9240,
        longitude: -43.9350,
        status: "Manutenção",
        tipo: "Torneira",
        descricao: "Temporariamente sem água."
    },
    {
        id: 3,
        nome: "Fonte da Savassi",
        latitude: -19.9400,
        longitude: -43.9330,
        status: "Disponível",
        tipo: "Bebedouro Pet",
        descricao: "Bebedouro adaptado para animais."
    },
    {
        id: 4,
        nome: "Mercado Central",
        latitude: -19.9230,
        longitude: -43.9420,
        status: "Disponível",
        tipo: "Bebedouro",
        descricao: "Próximo à entrada da Av. Amazonas."
    }
];

const TelaPrincipal = ({ aoClicarMapa }) => {
    return (
        <div className="principal-container">

            {/* Header Azul */}
            <header className="header-azul">
                <div className="header-content">
                    <div className="texto-saudacao">
                        <span>Olá,</span>
                        <h2>Usuário</h2>
                    </div>
                    <FaUserCircle size={48} className="icone-perfil" />
                </div>
            </header>

            {/* Busca */}
            <div className="container-busca">
                <div className="barra-busca">
                    <FaSearch color="#999" />
                    <input type="text" placeholder="Buscar por endereço..." />
                </div>
            </div>

            <div className="padding-lateral">
                {/* Mapa Widget */}
                <section className="secao-mapa">
                    <div className="titulo-secao">
                        <h3>Mapa de Localização</h3>
                        <span onClick={aoClicarMapa}>Ver tela cheia</span>
                    </div>

                    <div className="mapa-widget-wrapper">
                        {/* Passamos os dados MOCK para o mapa desenhar */}
                        <Mapa modoCadastro={false} fontes={FONTES_MOCK} />
                    </div>
                </section>

                {/* Lista de Fontes (Gerada a partir do Mock) */}
                <section className="secao-lista">
                    <h3>Fontes Próximas</h3>

                    {FONTES_MOCK.slice(0, 3).map((fonte) => (
                        <div className="card-fonte" key={fonte.id}>
                            <div className="icone-gota" style={{ color: fonte.status === 'Manutenção' ? 'orange' : '#4A90E2' }}>
                                💧
                            </div>
                            <div className="info-fonte">
                                <strong>{fonte.nome}</strong>
                                <p>{fonte.tipo} • {fonte.status}</p>
                            </div>
                            <div className="seta-detalhe">›</div>
                        </div>
                    ))}
                </section>
            </div>
        </div>
    );
};

export default TelaPrincipal;