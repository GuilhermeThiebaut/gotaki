import React, { useState, useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import './CadastroFonte.css';
import { FaArrowLeft, FaMapMarkerAlt } from 'react-icons/fa';
import { fonteService } from '../../services/api';

// Componente auxiliar de Avaliação (Mantido igual)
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
const CadastroFonte = ({ aoVoltar }) => {
  // ESTADOS
  const [nomeFonte, setNomeFonte] = useState('');
  const [endereco, setEndereco] = useState('');
  const [arquivoImagem, setArquivoImagem] = useState(null);
  const [urlPreviewImagem, setUrlPreviewImagem] = useState(null);

  const [seguranca, setSeguranca] = useState(3);
  const [funcionamento, setFuncionamento] = useState(3);
  const [saborAgua, setSaborAgua] = useState(3);
  const [acessibilidade, setAcessibilidade] = useState(3);
  const [comentario, setComentario] = useState('');

  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [loading, setLoading] = useState(false);

  // REFS
  const mapContainer = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);

  // --- INICIALIZAÇÃO DO MAPA ---
  useEffect(() => {
    if (map.current) return;

    mapboxgl.accessToken = 'pk.eyJ1IjoidGhpYmEiLCJhIjoiY21pbWIybmI2MGs5OTNmcHZkZTlobWdlbyJ9.jkBxBjuo4Uk31QGJYqOBoQ';

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [-44.0537, -19.9320],
      zoom: 13,
      dragPan: true
    });

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { longitude: lng, latitude: lat } = position.coords;
          setLatitude(lat);
          setLongitude(lng);

          map.current.flyTo({ center: [lng, lat], zoom: 15 });

          marker.current = new mapboxgl.Marker({ color: "#FF0000", draggable: false })
            .setLngLat([lng, lat])
            .addTo(map.current);

          if (!endereco) setEndereco(`Lat: ${lat.toFixed(5)}, Long: ${lng.toFixed(5)}`);
        },
        (error) => {
          console.warn("Erro GPS:", error);
          alert("Não conseguimos obter sua localização. Verifique o GPS.");
        }
      );
    }
  }, []);

  const handleImagemChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setArquivoImagem(file);
      setUrlPreviewImagem(URL.createObjectURL(file));
    }
  };

  const handleCadastrarFonte = async () => {
    if (!nomeFonte || !latitude || !longitude) {
      alert('Aguarde a localização do mapa e preencha o Nome.');
      return;
    }

    setLoading(true);

    try {
      const descricaoCompleta = `${endereco ? 'End: ' + endereco + '. ' : ''}${comentario} | Seg: ${seguranca}, Func: ${funcionamento}, Sabor: ${saborAgua}`;

      const dados = {
        nome: nomeFonte,
        descricao: descricaoCompleta,
        latitude: latitude,
        longitude: longitude,
        usuarioId: 1
      };

      await fonteService.cadastrar(dados);

      alert('Fonte cadastrada com sucesso! Sujeita a aprovação do administrador.');

      setNomeFonte(''); setEndereco(''); setComentario('');
      setUrlPreviewImagem(null);

      if (aoVoltar) aoVoltar();

    } catch (error) {
      console.error('Erro:', error);
      alert(`Erro ao cadastrar: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    // CONTÊINER PRINCIPAL: Flex Column para garantir fluxo contínuo
    <div className="pagina-mobile cadastro-container" style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      position: 'relative',
      backgroundColor: '#f5f5f5' // Fundo geral
    }}>

      {/* BOTÃO VOLTAR (Absoluto sobre o mapa) */}
      <button
        onClick={aoVoltar}
        style={{
          position: 'absolute', top: '20px', left: '20px', zIndex: 100,
          background: 'white', border: 'none', borderRadius: '50%',
          width: '40px', height: '40px', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.3)', cursor: 'pointer'
        }}
      >
        <FaArrowLeft size={20} color="#002244" />
      </button>

      {/* --- ÁREA DO MAPA (Topo da Lista) --- */}
      {/* flex-shrink: 0 garante que ele mantenha a altura mesmo com teclado aberto */}
      <div className="mapa-simulado" style={{ width: '100%', height: '40vh', flexShrink: 0, position: 'relative', padding: 0 }}>
        <div ref={mapContainer} style={{ width: '100%', height: '100%' }} />

        {!latitude && (
          <div style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            background: 'rgba(0,0,0,0.7)', color: 'white', padding: '10px', borderRadius: '10px',
            pointerEvents: 'none', zIndex: 1
          }}>
            <FaMapMarkerAlt /> Obtendo GPS...
          </div>
        )}
      </div>

      {/* --- CARD PRINCIPAL (Resto da Lista) --- */}
      {/* flex: 1 faz ele ocupar todo o espaço restante e crescer conforme o conteúdo */}
      <div className="card-principal" style={{
        flex: 1,
        width: '100%',
        marginTop: 0, // Remove sobreposição para ficar no mesmo plano
        borderRadius: '20px 20px 0 0', // Arredonda só em cima para encaixar no mapa
        marginBottom: 0,
        display: 'flex',
        flexDirection: 'column'
      }}>

        <div className="cabecalho-card" style={{ justifyContent: 'center', paddingTop: '15px' }}>
          <h2 className="titulo-fonte">Nova Fonte</h2>
        </div>

        <div className="conteudo-principal cadastro-campos">

          {/* Área de Imagem */}
          <label htmlFor="upload-imagem" className="area-imagem-upload">
            {urlPreviewImagem ? (
              <img src={urlPreviewImagem} alt="Preview" className="imagem-preview" />
            ) : (
              <div className="placeholder-imagem">
                <span>📷</span>
                <span>Adicionar</span>
              </div>
            )}
            <input id="upload-imagem" type="file" accept="image/*" onChange={handleImagemChange} style={{ display: 'none' }} />
          </label>

          {/* Campos de Texto */}
          <div className="informacoes-cadastro">
            <div className="input-group">
              <input
                type="text" placeholder="Nome do Local"
                value={nomeFonte} onChange={(e) => setNomeFonte(e.target.value)}
                className="input-padrao input-nome"
              />
            </div>

            <div className="input-group">
              <input
                type="text" placeholder="Endereço aproximado"
                value={endereco} onChange={(e) => setEndereco(e.target.value)}
                className="input-padrao"
              />
            </div>

            <p className="nota-mapa">
              {latitude
                ? <span style={{ color: 'green' }}>📍 Localização obtida via GPS!</span>
                : "* Aguardando GPS..."}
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
            id="comentario" value={comentario} onChange={(e) => setComentario(e.target.value)}
            placeholder="Ex: A água é gelada? Fica dentro de um parque?"
            rows="3" className="input-padrao"
          />
        </div>

        {/* Botão Padronizado */}
        <div className="area-botao-cadastro" style={{ marginBottom: '20px' }}>
          <button className="btn-padrao" onClick={handleCadastrarFonte} disabled={loading}>
            {loading ? 'ENVIANDO...' : 'ENVIAR CADASTRO'}
          </button>
        </div>

        <p className="aviso-aprovacao" style={{ textAlign: 'center', paddingBottom: '20px' }}>
          *Sujeito à aprovação do moderador
        </p>

      </div>

      {/* Footer fica no final do fluxo normal */}
      <footer className="footer-padrao" style={{ marginTop: 'auto' }}>
        <p>© Copyright 2025</p>
      </footer>

    </div>
  );
};

export default CadastroFonte;