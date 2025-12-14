import React, { useState } from 'react';
import './PainelAdmin.css';
import { FaArrowLeft } from 'react-icons/fa'; // Importando ícone de voltar

// Dados de exemplo para simular fontes pendentes de aprovação
const fontesIniciais = [
  { id: 1, nome: "Fonte da Liberdade", usuario: "Franklin", status: "Pendente", dataSubmissao: "20/11/2025", nota: 4, cidade: "BH" },
  { id: 2, nome: "Bebedouro da USP", usuario: "Erick", status: "Pendente", dataSubmissao: "21/11/2025", nota: 3, cidade: "SP" },
  { id: 3, nome: "Mina do Zé", usuario: "Lilianne", status: "Pendente", dataSubmissao: "22/11/2025", nota: 5, cidade: "RJ" },
];

// Adicionado a prop { aoVoltar }
const PainelAdmin = ({ aoVoltar }) => {
  // Estado para armazenar e manipular a lista de fontes
  const [fontes, setFontes] = useState(fontesIniciais);
  const [abaAtiva, setAbaAtiva] = useState('pendentes'); // 'pendentes' ou 'aprovadas'

  // Simulação: Lógica para aprovar uma fonte
  const handleAprovar = (id) => {
    // Na aplicação real, aqui haveria uma chamada POST/PUT para o Backend (BE-007)
    console.log(`Aprovação solicitada para ID: ${id}`);

    // Filtra a lista para remover a fonte e simular que ela foi aprovada/movida
    const novaLista = fontes.filter(fonte => fonte.id !== id);
    setFontes(novaLista);
    alert(`Fonte ID ${id} aprovada com sucesso!`);
  };

  // Simulação: Lógica para rejeitar uma fonte
  const handleRejeitar = (id) => {
    // Na aplicação real, haveria uma chamada DELETE para o Backend
    console.log(`Rejeição solicitada para ID: ${id}`);

    const novaLista = fontes.filter(fonte => fonte.id !== id);
    setFontes(novaLista);
    alert(`Fonte ID ${id} rejeitada e removida.`);
  };

  // Filtra as fontes que estão pendentes para exibição
  const fontesPendentes = fontes.filter(f => f.status === 'Pendente');

  // Filtra as fontes que estão aprovadas (Simulando uma lista separada para a aba 'aprovadas')
  const fontesAprovadas = [
    { id: 101, nome: "Fonte da Praça Central", status: "Aprovada" },
    { id: 102, nome: "Bica da Montanha", status: "Aprovada" }
  ];

  const listaAtual = abaAtiva === 'pendentes' ? fontesPendentes : fontesAprovadas;

  return (
    // Adicionado position: relative para o botão absoluto funcionar
    <div className="admin-fundo" style={{ position: 'relative' }}>

      {/* --- BOTÃO DE VOLTAR ADICIONADO --- */}
      <div
        onClick={aoVoltar}
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          cursor: 'pointer',
          zIndex: 10,
          background: 'white', // Fundo branco para garantir visibilidade
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
        }}
      >
        <FaArrowLeft size={20} color="#002244" />
      </div>
      {/* ---------------------------------- */}

      <div className="admin-container">
        <h2>Painel de Administração (RF-009)</h2>

        {/* Abas de Navegação */}
        <div className="tabs">
          <button
            className={`tab-btn ${abaAtiva === 'pendentes' ? 'active' : ''}`}
            onClick={() => setAbaAtiva('pendentes')}
          >
            Fontes Pendentes ({fontesPendentes.length})
          </button>
          <button
            className={`tab-btn ${abaAtiva === 'aprovadas' ? 'active' : ''}`}
            onClick={() => setAbaAtiva('aprovadas')}
          >
            Fontes Aprovadas
          </button>
        </div>

        {/* Tabela de Fontes */}
        {listaAtual.length > 0 ? (
          <table className="tabela-fontes">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Usuário</th>
                <th>Data</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {listaAtual.map(fonte => (
                <tr key={fonte.id}>
                  <td>{fonte.id}</td>
                  <td>{fonte.nome}</td>
                  <td>{fonte.usuario || 'N/A'}</td>
                  <td>{fonte.dataSubmissao || 'N/A'}</td>
                  <td className="actions">
                    {abaAtiva === 'pendentes' ? (
                      <>
                        <button className="btn-acao btn-aprovar" onClick={() => handleAprovar(fonte.id)}>Aprovar</button>
                        <button className="btn-acao btn-rejeitar" onClick={() => handleRejeitar(fonte.id)}>Rejeitar</button>
                      </>
                    ) : (
                      <>
                        <button className="btn-acao btn-editar">Editar</button>
                        <button className="btn-acao btn-rejeitar">Remover</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-data">Nenhuma fonte nesta lista.</p>
        )}

      </div>
      <p className="copyright">©copyright 2025 - Admin View</p>
    </div>
  );
};

export default PainelAdmin;