import React, { useState } from 'react';
import './DenunciarFonte.css'; 
// Ícones para upload
import { FaTimesCircle, FaCamera } from 'react-icons/fa'; 

// Opções de Problema (Para as tags/checkboxes)
const OPCOES_PROBLEMA = [
    'Falta de Água',
    'Quebrada/Vandalismo',
    'Má Higiene',
    'Inoperante',
    'Outro'
];

// REMOVIDO: O Componente NivelGravidade foi removido.

// Componente Principal
const DenunciarFonte = ({ fonteId, fonteNome = "Fonte da Praça Central", aoVoltar }) => {
    // ESTADOS DO FORMULÁRIO
    const [problemas, setProblemas] = useState([]); // Array de problemas selecionados
    // MANTIDO: gravidade com valor padrão, mas não é selecionado pelo usuário
    const [gravidade, setGravidade] = useState(3); 
    const [descricao, setDescricao] = useState('');
    const [arquivoFoto, setArquivoFoto] = useState(null);
    const [urlPreviewFoto, setUrlPreviewFoto] = useState(null);

    // Lógica para selecionar/desselecionar tags de problema
    const handleToggleProblema = (problema) => {
        setProblemas(prev => 
            prev.includes(problema)
                ? prev.filter(p => p !== problema) // Remove se já existe
                : [...prev, problema] // Adiciona se não existe
        );
    };

    // Lógica de Upload de Foto
    const handleFotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setArquivoFoto(file);
            setUrlPreviewFoto(URL.createObjectURL(file)); 
        }
    };
    
    // FUNÇÃO DE ENVIO PARA O BACKEND
    const handleEnviarDenuncia = async () => {
        // Validação Essencial
        if (problemas.length === 0 || !descricao.trim()) {
            alert('Por favor, selecione ao menos um problema e descreva a situação.');
            return;
        }

        const formData = new FormData();
        formData.append('fonteId', fonteId || 999);
        formData.append('gravidade', gravidade); // Gravidade ainda é enviada (valor fixo 3)
        formData.append('descricao', descricao);
        formData.append('tiposProblema', problemas.join(', '));
        
        if (arquivoFoto) {
            formData.append('foto', arquivoFoto);
        }

        try {
            // ENDPOINT SUGERIDO para Denúncia
            const urlDenuncia = '/api/denuncias';
            const response = await fetch(urlDenuncia, { 
                method: 'POST',
                body: formData, 
            });

            if (response.ok) {
                alert('Denúncia enviada com sucesso! Agradecemos sua colaboração.');
                aoVoltar(); 
            } else {
                const errorData = await response.json();
                alert(`Erro ao enviar denúncia: ${errorData.message || 'Erro de servidor'}`);
            }
        } catch (error) {
            console.error('Erro de rede:', error);
            alert('Erro de conexão ao tentar denunciar.');
        }
    };

    return (
        <div className="pagina-mobile denuncia-container">
            
            {/* Área superior do mapa (Simulada) */}
            <div className="mapa-simulado">
                <p>Localização da Fonte: {fonteNome}</p>
            </div>

            <div className="card-principal denuncia-card">
                
                <h1 className="titulo-denuncia">Denunciar Problema</h1>
                <p className="fonte-alvo">Fonte: <strong>{fonteNome}</strong></p>

                <hr className="separador" />

                {/* --- SELEÇÃO DO PROBLEMA (TAGS) --- */}
                <div className="secao-input">
                    <label className="label-denuncia">O que aconteceu?</label>
                    <div className="opcoes-tags">
                        {OPCOES_PROBLEMA.map(problema => (
                            <button
                                key={problema}
                                type="button"
                                className={`tag-problema ${problemas.includes(problema) ? 'selecionada' : ''}`}
                                onClick={() => handleToggleProblema(problema)}
                            >
                                {problema}
                            </button>
                        ))}
                    </div>
                </div>

                {/* REMOVIDO: O bloco de GRAVIDADE foi removido daqui */}
                
                {/* --- DESCRIÇÃO --- */}
                <div className="secao-input">
                    <label htmlFor="descricao" className="label-denuncia">Descreva o Problema:</label>
                    <textarea 
                        id="descricao"
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                        placeholder="Detalhe o dano, a falha, ou o motivo da denúncia..."
                        rows="4"
                        className="input-descricao"
                    />
                </div>

                {/* --- UPLOAD DE FOTO --- */}
                <div className="secao-input">
                    <label htmlFor="upload-prova" className="area-imagem-upload denuncia-upload">
                        {urlPreviewFoto ? (
                            <img src={urlPreviewFoto} alt="Prova do Dano" className="imagem-preview" />
                        ) : (
                            <div className="placeholder-imagem">
                                <FaCamera size={24} />
                                <span>Anexar Foto (Opcional)</span>
                            </div>
                        )}
                        <input
                            id="upload-prova"
                            type="file"
                            accept="image/*"
                            onChange={handleFotoChange}
                            style={{ display: 'none' }}
                        />
                    </label>
                    {urlPreviewFoto && 
                        <button className="remover-foto" onClick={() => { setArquivoFoto(null); setUrlPreviewFoto(null); }}>
                            <FaTimesCircle /> Remover Foto
                        </button>
                    }
                </div>
                

                {/* --- BOTÕES DE AÇÃO --- */}
                <button className="botao-enviar-denuncia" onClick={handleEnviarDenuncia}>
                    ENVIAR DENÚNCIA
                </button>
                
                <button className="botao-cancelar-denuncia" onClick={aoVoltar}>
                    CANCELAR
                </button>

            </div>
        </div>
    );
};

export default DenunciarFonte;