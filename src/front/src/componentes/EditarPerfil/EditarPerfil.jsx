import React, { useState } from 'react';
import './EditarPerfil.css';
import { FaUser, FaEnvelope, FaBuilding, FaTimes, FaCamera } from 'react-icons/fa';
import { authService } from '../../services/api';

const EditarPerfil = ({ perfilAtual, onFechar, onSalvar }) => {
    // Tratando maiúsculas/minúsculas do banco
    const [nome, setNome] = useState(perfilAtual.nome || perfilAtual.Nome || '');
    const [email, setEmail] = useState(perfilAtual.email || perfilAtual.Email || '');
    const [estado, setEstado] = useState(perfilAtual.estado || perfilAtual.Estado || '');
    const [cidade, setCidade] = useState(perfilAtual.cidade || perfilAtual.Cidade || '');

    // Estados para Upload
    const [arquivoFoto, setArquivoFoto] = useState(null);

    // Define a URL inicial da foto (se existir)
    const getInitialPreview = () => {
        const url = perfilAtual.avatarUrl || perfilAtual.AvatarUrl;
        if (url) {
            return url.startsWith('http') ? url : `https://gotaki-api-prod-d6hhfvgag2b3eye0.canadacentral-01.azurewebsites.net${url}`;
        }
        return null;
    };
    const [previewFoto, setPreviewFoto] = useState(getInitialPreview());

    // Função ao selecionar arquivo
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setArquivoFoto(file);
            setPreviewFoto(URL.createObjectURL(file)); // Cria URL temporária local
        }
    };

    const handleSalvarAlteracoes = async () => {
        try {
            // USAMOS FORMDATA PARA ENVIAR ARQUIVOS
            const formData = new FormData();
            formData.append('nome', nome);
            formData.append('email', email);
            formData.append('estado', estado);
            formData.append('cidade', cidade);

            // Só anexa se o usuário selecionou foto nova
            if (arquivoFoto) {
                formData.append('foto', arquivoFoto);
            }

            const idUsuario = perfilAtual.id || perfilAtual.ID;

            await authService.updateProfile(idUsuario, formData);

            alert('Perfil atualizado com sucesso!');
            onSalvar(); // Fecha e recarrega

        } catch (error) {
            console.error('Erro:', error);
            alert('Erro ao salvar alterações.');
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-edicao-perfil">
                <button className="modal-fechar" onClick={onFechar}>
                    <FaTimes size={20} />
                </button>

                <h1 className="titulo-edicao">Editar Perfil</h1>

                <div className="logo-e-avatar">
                    <div className="avatar-wrapper">
                        {/* Preview da Foto */}
                        <img
                            src={previewFoto || `https://ui-avatars.com/api/?name=${nome || 'User'}`}
                            alt="Avatar"
                            className="perfil-avatar-edicao"
                            style={{ objectFit: 'cover' }}
                        />
                        {/* Botão Câmera sobreposto */}
                        <label htmlFor="input-foto" className="icone-lapis" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <FaCamera size={14} />
                        </label>
                        <input
                            id="input-foto"
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            style={{ display: 'none' }}
                        />
                    </div>
                    <p style={{ fontSize: '12px', color: '#ccc', marginTop: '5px' }}>Toque na câmera para alterar</p>
                </div>

                <div className="input-field">
                    <FaUser className="icone-input" />
                    <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Nome Completo" />
                </div>

                <div className="input-field">
                    <FaEnvelope className="icone-input" />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
                </div>

                <div className="input-field">
                    <FaBuilding className="icone-input" />
                    <input type="text" value={estado} onChange={(e) => setEstado(e.target.value)} placeholder="Estado (Ex: MG)" />
                </div>

                <div className="input-field">
                    <FaBuilding className="icone-input" />
                    <input type="text" value={cidade} onChange={(e) => setCidade(e.target.value)} placeholder="Cidade" />
                </div>

                <button className="botao-salvar" onClick={handleSalvarAlteracoes}>
                    Salvar alterações
                </button>
            </div>
        </div>
    );
};

export default EditarPerfil;