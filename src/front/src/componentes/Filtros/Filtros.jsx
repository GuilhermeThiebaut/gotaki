import React, { useState } from 'react';
import './Filtros.css';

// Componente auxiliar para renderizar opções de seleção de nota (Ex: Acessibilidade Mínima)
const NotaMinimaSelect = ({ titulo, notaMinima, onMudarNota }) => {
  return (
    <div className="filtro-secao nota-secao">
      <label>{titulo} (Mínimo):</label>
      <select value={notaMinima} onChange={(e) => onMudarNota(parseInt(e.target.value))}>
        {/* Opção '0' pode significar 'sem filtro' */}
        <option value={0}>Todas</option>
        <option value={1}>💧 Mínimo 1</option>
        <option value={2}>💧💧 Mínimo 2</option>
        <option value={3}>💧💧💧 Mínimo 3</option>
        <option value={4}>💧💧💧💧 Mínimo 4</option>
        <option value={5}>💧💧💧💧💧 Mínimo 5</option>
      </select>
    </div>
  );
};

const Filtros = ({ onApplyFilters }) => {
  // 1. Estados para Filtros de Localização/Status
  const [enderecoBusca, setEnderecoBusca] = useState('');
  const [proximasAtivo, setProximasAtivo] = useState(false); // Fontes próximas à localização atual
  const [salvasAtivo, setSalvasAtivo] = useState(false);     // Fontes salvas pelo usuário
  const [favoritasAtivo, setFavoritasAtivo] = useState(false); // Fontes favoritadas

  // 2. Estados para Filtros de Atributos (Notas Mínimas)
  const [minAcessibilidade, setMinAcessibilidade] = useState(0);
  const [minSabor, setMinSabor] = useState(0);
  const [minFuncionamento, setMinFuncionamento] = useState(0);
  const [minSeguranca, setMinSeguranca] = useState(0);

  // Função para aplicar e consolidar todos os filtros
  const handleAplicarFiltros = () => {
    const filtrosAtuais = {
      // Localização / Status
      enderecoBusca,
      proximasAtivo,
      salvasAtivo,
      favoritasAtivo,
      
      // Avaliações Mínimas
      minAcessibilidade,
      minSabor,
      minFuncionamento,
      minSeguranca,
    };
    
    // Na aplicação real, 'onApplyFilters' enviaria esses dados para o componente pai
    // e ele chamaria o endpoint do Backend (BE-006)
    console.log('Filtros Aplicados:', filtrosAtuais);
    onApplyFilters(filtrosAtuais); // ✅ Ativar chamada ao Backend
  };

  return (
    <div className="filtros-container">
      <h2>Filtros de Fontes</h2>

      {/* 1. FILTROS DE LOCALIZAÇÃO E STATUS */}
      <div className="filtro-grupo localizacao-status">
        <h3>Onde Buscar?</h3>
        
        {/* Input de Endereço */}
        <div className="filtro-secao">
          <label htmlFor="endereco-busca">Endereço/Ponto de Referência:</label>
          <input
            id="endereco-busca"
            type="text"
            placeholder="Digite um endereço ou nome de lugar"
            value={enderecoBusca}
            onChange={(e) => setEnderecoBusca(e.target.value)}
            className="input-endereco"
          />
        </div>
        
        {/* Botões de Status (Toggle) */}
        <div className="botoes-status">
            <button 
                className={`btn-toggle ${proximasAtivo ? 'ativo' : ''}`}
                onClick={() => setProximasAtivo(prev => !prev)}>
                📍 Próximas a Mim
            </button>
            <button 
                className={`btn-toggle ${salvasAtivo ? 'ativo' : ''}`}
                onClick={() => setSalvasAtivo(prev => !prev)}>
                💾 Fontes Salvas
            </button>
            <button 
                className={`btn-toggle ${favoritasAtivo ? 'ativo' : ''}`}
                onClick={() => setFavoritasAtivo(prev => !prev)}>
                ❤️ Fontes Favoritas
            </button>
        </div>
      </div>

      <hr className="separador" />

      {/* 2. FILTROS DE AVALIAÇÃO (HIERARQUIA) */}
      <div className="filtro-grupo avaliacoes">
        <h3>Avaliação Mínima</h3>
        
        <NotaMinimaSelect 
          titulo="Acessibilidade" 
          notaMinima={minAcessibilidade} 
          onMudarNota={setMinAcessibilidade}
        />
        
        <NotaMinimaSelect 
          titulo="Segurança" 
          notaMinima={minSeguranca} 
          onMudarNota={setMinSeguranca}
        />

        <NotaMinimaSelect 
          titulo="Sabor da Água" 
          notaMinima={minSabor} 
          onMudarNota={setMinSabor}
        />
        
        <NotaMinimaSelect 
          titulo="Funcionamento" 
          notaMinima={minFuncionamento} 
          onMudarNota={setMinFuncionamento}
        />

      </div>

      {/* Botão de Aplicação Principal */}
      <button className="botao-aplicar" onClick={handleAplicarFiltros}>
        Buscar Fontes
      </button>

      <p className="nota-simulacao">**Os filtros ativos serão enviados ao Backend (BE-005/BE-006) para a busca no mapa.**</p>
    </div>
  );
};

export default Filtros;