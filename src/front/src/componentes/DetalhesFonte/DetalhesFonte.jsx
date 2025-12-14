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
const DetalhesFonte = ({ fonte }) => {
  
  const dadosFonte = fonte || {
    nome: "Fonte do Parque Central",
    endereco: "Av. Afonso Pena, 1000",
    cidadeEstadoCEP: "Centro, Belo Horizonte - MG",
    distancia: "250m",
    imagem: "https://via.placeholder.com/150"
  };

  const [comentario, setComentario] = useState('');
  const [isFavorita, setIsFavorita] = useState(false);

  const [seguranca, setSeguranca] = useState(4);
  const [funcionamento, setFuncionamento] = useState(3);
  const [saborAgua, setSaborAgua] = useState(3);
  const [acessibilidade, setAcessibilidade] = useState(5);

  const handleSair = () => {
    alert('Navegar para Home ou Mapa');
  };

  const handleToggleFavorito = () => {
    setIsFavorita(prev => !prev);
  };
  
 // NOVO CÓDIGO (Com fetch para a API)

const handleEnviarAvaliacao = async () => {
    // 1. Montar o objeto de dados a ser enviado
    const dadosAvaliacao = {
        fonteId: dadosFonte.id || null, 
        comentario: comentario,
        avaliacoes: {
            seguranca,
            funcionamento,
            saborAgua,
            acessibilidade,
        },
    };

    try {
        // 2. Usar 'fetch' para enviar os dados para o seu backend/API
        const response = await fetch('SUA_URL_DA_API/avaliacoes', { // <== SUBSTITUIR ESTA URL!
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(dadosAvaliacao), 
        });

        // 3. Verificar a resposta
        if (response.ok) {
            alert('Avaliação enviada com sucesso para a API!');
            setComentario(''); 
        } else {
            const erroData = await response.json(); 
            alert(`Erro ao enviar avaliação: ${erroData.message || 'Erro de servidor'}`);
        }
    } catch (error) {
        console.error('Erro de rede ao enviar avaliação:', error);
        alert('Erro de conexão. Verifique se o servidor está ativo.');
    }
};

  return (
    <div className="pagina-mobile detalhes-container">
      
      {/* Área superior do mapa (simulada) */}
      <div className="mapa-simulado">
         <p style={{paddingTop: '80px', textAlign: 'center', opacity: 0.5, color: 'white'}}>Mapa de Localização</p>
      </div>

      <div className="card-principal">
        
        <div className="cabecalho-card">
          <button
            className="botao-favorito"
            onClick={handleToggleFavorito}
          >
            {isFavorita ? '❤️' : '🤍'}
          </button>
          
          <h2 className="titulo-fonte">Fonte de Água</h2>
        </div>

        <div className="conteudo-principal">
          <img
            src={dadosFonte.imagem}
            alt={dadosFonte.nome}
            className="imagem-fonte"
          />
          <div className="informacoes">
            <h1 className="nome-local">{dadosFonte.nome}</h1>
            <p className="endereco">
              {dadosFonte.endereco}<br />
              {dadosFonte.cidadeEstadoCEP}
            </p>
            <p className="distancia">
              📍 Distância: <strong>{dadosFonte.distancia}</strong>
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
        
        {/* Botões Padronizados com a Home */}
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