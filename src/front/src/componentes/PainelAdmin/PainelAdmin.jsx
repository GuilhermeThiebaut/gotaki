import React, { useState, useEffect } from 'react';
import './PainelAdmin.css';
import { FaArrowLeft, FaCheck, FaTimes, FaTrash } from 'react-icons/fa'; // Ícones
import { fonteService } from '../../services/api'; // Importando a API

const PainelAdmin = ({ aoVoltar }) => {
  // Estado que guarda a lista atual (seja pendente ou aprovada)
  const [fontes, setFontes] = useState([]);
  const [abaAtiva, setAbaAtiva] = useState('pendentes'); // 'pendentes' ou 'aprovadas'
  const [loading, setLoading] = useState(false);

  // --- LÓGICA DE CARREGAMENTO ---
  const carregarDados = async () => {
    setLoading(true);
    try {
      let dados;
      if (abaAtiva === 'pendentes') {
        dados = await fonteService.listarPendentes();
      } else {
        dados = await fonteService.listarAprovadas();
      }

      // Formata os dados do banco para o formato da tabela
      const formatado = dados.map(f => ({
        id: f.ID,
        nome: f.Nome,
        usuario: f.UsuarioID ? `ID ${f.UsuarioID}` : 'Anônimo',
        // Formata a data (ex: 15/12/2025)
        dataSubmissao: new Date(f.DataCriacao).toLocaleDateString('pt-BR'),
        status: f.Status
      }));

      setFontes(formatado);
    } catch (error) {
      console.error("Erro ao carregar fontes:", error);
    } finally {
      setLoading(false);
    }
  };

  // Recarrega sempre que mudar a aba
  useEffect(() => {
    carregarDados();
  }, [abaAtiva]);

  // --- AÇÕES REAIS ---

  const handleAprovar = async (id) => {
    // Usando window.confirm para evitar erros
    if (!window.confirm(`Deseja aprovar a fonte ID ${id}? Ela ficará visível no mapa.`)) return;

    try {
      await fonteService.aprovar(id);
      alert(`Fonte ID ${id} aprovada com sucesso!`);
      carregarDados(); // Atualiza a lista na hora
    } catch (error) {
      alert("Erro ao aprovar. Tente novamente.");
    }
  };

  const handleRejeitar = async (id) => {
    if (!window.confirm(`Tem certeza que deseja REJEITAR/EXCLUIR a fonte ID ${id}?`)) return;

    try {
      await fonteService.reprovar(id); // Isso deleta do banco
      alert(`Fonte ID ${id} removida.`);
      carregarDados();
    } catch (error) {
      alert("Erro ao remover.");
    }
  };

  return (
    <div className="admin-fundo" style={{ position: 'relative' }}>

      {/* Botão de Voltar */}
      <div
        onClick={aoVoltar}
        style={{
          position: 'absolute', top: '20px', left: '20px', cursor: 'pointer', zIndex: 10,
          background: 'white', borderRadius: '50%', width: '40px', height: '40px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
        }}
      >
        <FaArrowLeft size={20} color="#002244" />
      </div>

      <div className="admin-container">
        <h2>Painel de Administração</h2>

        {/* Abas de Navegação */}
        <div className="tabs">
          <button
            className={`tab-btn ${abaAtiva === 'pendentes' ? 'active' : ''}`}
            onClick={() => setAbaAtiva('pendentes')}
          >
            Fontes Pendentes
          </button>
          <button
            className={`tab-btn ${abaAtiva === 'aprovadas' ? 'active' : ''}`}
            onClick={() => setAbaAtiva('aprovadas')}
          >
            Fontes Aprovadas
          </button>
        </div>

        {/* Tabela de Fontes */}
        {loading ? (
          <p className="loading-text">Carregando dados...</p>
        ) : fontes.length > 0 ? (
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
              {fontes.map(fonte => (
                <tr key={fonte.id}>
                  <td>{fonte.id}</td>
                  <td>{fonte.nome}</td>
                  <td>{fonte.usuario}</td>
                  <td>{fonte.dataSubmissao}</td>
                  <td className="actions">
                    {abaAtiva === 'pendentes' ? (
                      <>
                        <button
                          className="btn-acao btn-aprovar"
                          onClick={() => handleAprovar(fonte.id)}
                          title="Aprovar"
                        >
                          <FaCheck /> Aprovar
                        </button>
                        <button
                          className="btn-acao btn-rejeitar"
                          onClick={() => handleRejeitar(fonte.id)}
                          title="Rejeitar"
                        >
                          <FaTimes /> Rejeitar
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="btn-acao btn-rejeitar"
                          onClick={() => handleRejeitar(fonte.id)}
                          title="Remover do Mapa"
                        >
                          <FaTrash /> Remover
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-data">
            {abaAtiva === 'pendentes'
              ? 'Nenhuma solicitação pendente no momento.'
              : 'Nenhuma fonte aprovada ainda.'}
          </p>
        )}

      </div>
      <p className="copyright">©copyright 2025 - Admin View</p>
    </div>
  );
};

export default PainelAdmin;