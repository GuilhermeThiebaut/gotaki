import React, { useState } from 'react';
import './CadastroFonte.css';
import { FaArrowLeft } from 'react-icons/fa'; // Importando o ícone da setinha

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
// Recebe a prop 'aoVoltar' vinda do App.jsx
const CadastroFonte = ({ aoVoltar }) => {
  // ESTADOS PARA OS DADOS DO FORMULÁRIO
  const [nomeFonte, setNomeFonte] = useState('');
  const [endereco, setEndereco] = useState('');
  const [arquivoImagem, setArquivoImagem] = useState(null);
  const [urlPreviewImagem, setUrlPreviewImagem] = useState(null);

  // ESTADOS PARA AVALIAÇÕES INICIAIS
  const [seguranca, setSeguranca] = useState(3);
  const [funcionamento, setFuncionamento] = useState(3);
  const [saborAgua, setSaborAgua] = useState(3);
  const [acessibilidade, setAcessibilidade] = useState(3);
  const [comentario, setComentario] = useState('');

  // ESTADOS PARA COORDENADAS DO MAPA
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);

  // FUNÇÃO DE PRÉ-VISUALIZAÇÃO DE IMAGEM
  const handleImagemChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setArquivoImagem(file);
      setUrlPreviewImagem(URL.createObjectURL(file));
    }
  };

  // FUNÇÃO PARA SIMULAR SELEÇÃO DE LOCALIZAÇÃO (LIGADA AO onClick do mapa simulado)
  const handleSelectMapLocation = () => {
    // Simula a captura de coordenadas
    setLatitude(-19.9190);
    setLongitude(-43.9387);
    alert('Localização (simulada) selecionada! Clique em ENVIAR CADASTRO.');
  };

  // FUNÇÃO DE ENVIO PARA O BACKEND (COMPLETA COM fetch e FormData)
  const handleCadastrarFonte = async () => {
    // 1. Validação essencial: todos os campos, imagem e coordenadas precisam ser preenchidos.
    if (!nomeFonte || !endereco || !arquivoImagem || !latitude || !longitude) {
      alert('Por favor, preencha o Nome, Endereço, adicione uma imagem e clique no mapa.');
      return;
    }

    // 2. Montagem do FormData (para enviar texto e arquivo)
    const formData = new FormData();
    formData.append('nome', nomeFonte);
    formData.append('endereco', endereco);
    formData.append('comentario', comentario);
    formData.append('imagem', arquivoImagem);

    // INCLUSÃO DAS COORDENADAS
    formData.append('latitude', latitude);
    formData.append('longitude', longitude);

    // Adiciona as avaliações iniciais
    formData.append('seguranca', seguranca);
    formData.append('funcionamento', funcionamento);
    formData.append('saborAgua', saborAgua);
    formData.append('acessibilidade', acessibilidade);

    try {
      // 3. ENVIANDO PARA O ENDPOINT DA API (URL sugerida)
      // Ajuste a URL se necessário para o seu backend na Azure
      const urlCadastro = 'https://gotaki-api-prod-d6hhfvgag2b3eye0.canadacentral-01.azurewebsites.net/api/fontes';
      const response = await fetch(urlCadastro, {
        method: 'POST',
        body: formData, // O navegador define o Content-Type como multipart/form-data
      });

      // 4. Tratamento da Resposta
      if (response.ok) {
        alert('Fonte cadastrada com sucesso! Sujeita a aprovação do administrador.');
        // Limpar o formulário
        setNomeFonte(''); setEndereco(''); setComentario('');
        setArquivoImagem(null); setUrlPreviewImagem(null);
        setLatitude(null); setLongitude(null);

        // Volta para a tela anterior se desejar
        if (aoVoltar) aoVoltar();
      } else {
        const errorData = await response.json();
        alert(`Erro ao cadastrar: ${errorData.message || 'Erro de servidor'}`);
      }
    } catch (error) {
      console.error('Erro de rede:', error);
      alert('Erro de conexão. Verifique se o servidor está ativo.');
    }
  };

  return (
    <div className="pagina-mobile cadastro-container" style={{ position: 'relative' }}>

      {/* --- BOTÃO DE VOLTAR ADICIONADO --- */}
      <button
        onClick={aoVoltar}
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          zIndex: 100, // Garante que fique acima do mapa
          background: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
          cursor: 'pointer'
        }}
      >
        <FaArrowLeft size={20} color="#002244" />
      </button>
      {/* ---------------------------------- */}

      {/* Área superior do mapa (CLICÁVEL para simular seleção) */}
      <div
        className="mapa-simulado"
        onClick={handleSelectMapLocation} // LIGAÇÃO COM A FUNÇÃO DE SIMULAÇÃO
      >
        <p style={{ paddingTop: '80px', textAlign: 'center', color: 'rgba(255,255,255,0.7)' }}>
          Mapa de Seleção
        </p>
      </div>

      <div className="card-principal">
        <div className="cabecalho-card" style={{ justifyContent: 'center' }}>
          {/* Coração removido; o título agora está centralizado */}
          <h2 className="titulo-fonte">Nova Fonte</h2>
        </div>

        <div className="conteudo-principal cadastro-campos">

          {/* 1. Área de Imagem */}
          <label htmlFor="upload-imagem" className="area-imagem-upload">
            {urlPreviewImagem ? (
              <img
                src={urlPreviewImagem}
                alt="Preview"
                className="imagem-preview"
              />
            ) : (
              <div className="placeholder-imagem">
                <span>📷</span>
                <span>Adicionar</span>
              </div>
            )}
            <input
              id="upload-imagem"
              type="file"
              accept="image/*"
              onChange={handleImagemChange}
              style={{ display: 'none' }}
            />
          </label>

          {/* 2. Campos de Texto */}
          <div className="informacoes-cadastro">
            <div className="input-group">
              <input
                type="text"
                placeholder="Nome do Local"
                value={nomeFonte}
                onChange={(e) => setNomeFonte(e.target.value)}
                className="input-padrao input-nome"
              />
            </div>

            <div className="input-group">
              <input
                type="text"
                placeholder="Endereço aproximado"
                value={endereco}
                onChange={(e) => setEndereco(e.target.value)}
                className="input-padrao"
              />
            </div>

            <p className="nota-mapa">
              * Clique no mapa acima para ajustar
              {latitude && <span style={{ display: 'block', color: 'white', marginTop: '5px' }}> (Lat/Long salvas!)</span>}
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
          <label htmlFor="comentario">Observações:</label>
          <textarea
            id="comentario"
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
            placeholder="Ex: A água é gelada? Fica dentro de um parque?"
            rows="3"
            className="input-padrao"
          />
        </div>

        {/* Botão Padronizado */}
        <div className="area-botao-cadastro">
          <button
            className="btn-padrao"
            onClick={handleCadastrarFonte}
          >
            ENVIAR CADASTRO
          </button>
        </div>

        <p className="aviso-aprovacao">
          *Sujeito à aprovação do moderador
        </p>

      </div>
      <footer className="footer-padrao">
        <p>© Copyright 2025</p>
      </footer>

    </div>
  );
};

export default CadastroFonte;