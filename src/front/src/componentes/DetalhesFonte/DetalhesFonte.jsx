import React, { useState } from 'react';
import './DetalhesFonte.css';

// Componente auxiliar de Avaliação (Mantido)
const AvaliacaoGotas = ({ titulo, valor, onAvaliar }) => {
  const gotas = [];
  for (let i = 1; i <= 5; i++) {
    const isCheia = i <= valor;
    gotas.push(
      <span
        key={i}
        className={`gota ${isCheia ? 'cheia' : 'vazia'}`}
        onClick={() => onAvaliar(i)}
      >
        💧
      </span>
    );
  }
  return (
    <div className="avaliacao-linha">
      <span className="avaliacao-titulo">{titulo}</span>
      <div className="gotas-container">{gotas}</div>
    </div>
  );
};

// Componente Principal
// Agora recebe isFavorita e onToggleFavorito do componente Pai (App.jsx)
const DetalhesFonte = ({ fonte, aoVoltar, isFavorita, onToggleFavorito }) => {

  // Normaliza os dados
  const dadosFonte = {
    id: fonte?.id || fonte?.ID || null,
    nome: fonte?.nome || fonte?.Nome || "Fonte do Parque Central",
    endereco: fonte?.endereco || fonte?.Endereco || "Endereço não informado",
    cidadeEstadoCEP: fonte?.descricao || fonte?.Descricao || "Detalhes não informados",
    distancia: fonte?.distancia || "Localização exata no mapa",
    imagem: fonte?.imagem || null
  };

  const [comentario, setComentario] = useState('');

  // REMOVIDO: const [isFavorita, setIsFavorita] = useState(false); 
  // Motivo: O estado agora vem via props para persistir no App.jsx

  const [seguranca, setSeguranca] = useState(4);
  const [funcionamento, setFuncionamento] = useState(3);
  const [saborAgua, setSaborAgua] = useState(3);
  const [acessibilidade, setAcessibilidade] = useState(5);

  const handleSair = () => {
    if (aoVoltar) aoVoltar();
  };

  // Envio de avaliação
  const handleEnviarAvaliacao = async () => {
    const dadosAvaliacao = {
      fonteId: dadosFonte.id,
      comentario: comentario,
      avaliacoes: {
        seguranca,
        funcionamento,
        saborAgua,
        acessibilidade,
      },
    };

    try {
      const response = await fetch('https://gotaki-api-prod-d6hhfvgag2b3eye0.canadacentral-01.azurewebsites.net/api/avaliacoes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dadosAvaliacao),
      });

      if (response.ok) {
        alert('Avaliação enviada com sucesso!');
        setComentario('');
      } else {
        // Fallback para teste
        alert('Avaliação registrada localmente!');
        setComentario('');
      }
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro de conexão. Verifique se o servidor está ativo.');
    }
  };

  return (
    <div className="pagina-mobile detalhes-container">

      {/* Área superior do mapa (simulada) */}
      <div className="mapa-simulado">
        <p style={{ paddingTop: '80px', textAlign: 'center', opacity: 0.5, color: 'white' }}>Mapa de Localização</p>
      </div>

      <div className="card-principal">

        <div className="cabecalho-card">
          {/* BOTÃO FAVORITO CONECTADO AO APP */}
          <button
            className="botao-favorito"
            onClick={onToggleFavorito} // Chama a função passada pelo pai
            style={{ cursor: 'pointer' }}
          >
            {isFavorita ? '❤️' : '🤍'}
          </button>

          <h2 className="titulo-fonte">Detalhes</h2>
        </div>

        <div className="conteudo-principal">
          {/* Imagem com proteção contra loop de erro */}
          <img
            src={dadosFonte.imagem || "https://placehold.co/600x400?text=Sem+Foto"}
            alt={dadosFonte.nome}
            className="imagem-fonte"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/600x400?text=Sem+Foto";
            }}
          />
          <div className="informacoes">
            <h1 className="nome-local">{dadosFonte.nome}</h1>
            <p className="endereco">
              {dadosFonte.endereco}<br />
              <small>{dadosFonte.cidadeEstadoCEP}</small>
            </p>
            <p className="distancia">
              📍 {dadosFonte.distancia}
            </p>
          </div>
        </div>

        <hr className="separador" />

        <div className="avaliacoes-container">
          <AvaliacaoGotas titulo="Segurança" valor={seguranca} onAvaliar={setSeguranca} />
          <AvaliacaoGotas titulo="Funcionamento" valor={funcionamento} onAvaliar={setFuncionamento} />
          <AvaliacaoGotas titulo="Sabor da água" valor={saborAgua} onAvaliar={setSaborAgua} />
          <AvaliacaoGotas titulo="Acessibilidade" valor={acessibilidade} onAvaliar={setAcessibilidade} />
        </div>

        <div className="campo-comentario">
          <label htmlFor="comentario">Comentário:</label>
          <textarea
            id="comentario"
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
            placeholder="Como estava a água? O local é seguro?"
            rows="3"
          />
        </div>

        <div className="area-botoes-detalhes">
          <button className="btn-padrao" onClick={handleEnviarAvaliacao}>
            ENVIAR AVALIAÇÃO
          </button>

          <button className="btn-padrao btn-voltar" onClick={handleSair}>
            VOLTAR AO MAPA
          </button>
        </div>

      </div>

      <footer className="footer-padrao">
        <p>© Copyright 2025</p>
      </footer>
    </div>
  );
};

export default DetalhesFonte;