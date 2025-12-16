// Arquivo: src/front/src/services/api.js

// URL da sua API na Azure
const API_URL = "https://gotaki-api-prod-d6hhfvgag2b3eye0.canadacentral-01.azurewebsites.net/api";

// Função auxiliar de headers para Autenticação
const getAuthHeaders = (isMultipart = false) => {
  const token = localStorage.getItem('token');
  const headers = {
    'Authorization': `Bearer ${token}`
  };
  // Se for upload de arquivo (Multipart), NÃO definimos Content-Type manualmente
  // O navegador faz isso sozinho definindo o boundary correto.
  // Se for JSON (padrão), definimos application/json.
  if (!isMultipart) {
    headers['Content-Type'] = 'application/json';
  }
  return headers;
};

// --- SERVIÇO DE AUTENTICAÇÃO E USUÁRIOS ---
export const authService = {
  // LOGIN
  login: async (email, senha) => {
    try {
      const response = await fetch(`${API_URL}/usuarios/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha }),
      });

      // Proteção contra respostas não-JSON (Erros 404/500 HTML do servidor)
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text();
        console.error("Erro API:", text);
        throw new Error(`Erro na API (${response.status}): Resposta inválida.`);
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Erro ao fazer login.');
      }

      return data;
    } catch (error) {
      console.error("Erro no Login:", error);
      throw error;
    }
  },

  // CADASTRO DE USUÁRIO
  register: async (userData) => {
    const response = await fetch(`${API_URL}/usuarios`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });

    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      throw new Error(`Erro na API (${response.status})`);
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.erro || 'Erro ao cadastrar.');
    }

    return data;
  },

  // BUSCAR USUÁRIO POR ID
  getUserById: async (id) => {
    const response = await fetch(`${API_URL}/usuarios/${id}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error('Erro ao buscar dados do usuário');
    return await response.json();
  },

  // ATUALIZAR PERFIL
  updateProfile: async (id, dados) => {
    // Nota: Se estiver enviando JSON (sem foto), usamos Content-Type: application/json
    // Se 'dados' for FormData, o getAuthHeaders(true) resolve.
    const isFormData = dados instanceof FormData;

    const response = await fetch(`${API_URL}/usuarios/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(isFormData),
      body: isFormData ? dados : JSON.stringify(dados),
    });

    if (!response.ok) {
      try {
        const erro = await response.json();
        throw new Error(erro.message || 'Erro ao atualizar perfil.');
      } catch {
        throw new Error(`Erro ${response.status} ao atualizar.`);
      }
    }
    return await response.json();
  }
};

// --- SERVIÇO DE FONTES (NOVO) ---
export const fonteService = {
  // CADASTRAR NOVA FONTE
  cadastrar: async (dados) => {
    const response = await fetch(`${API_URL}/fontes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });

    if (!response.ok) {
      const erro = await response.json();
      throw new Error(erro.message || 'Erro ao cadastrar fonte');
    }
    return await response.json();
  },

  // LISTAR PENDENTES (Para o Admin)
  listarPendentes: async () => {
    const response = await fetch(`${API_URL}/fontes/pendentes`);
    if (!response.ok) throw new Error('Erro ao buscar fontes pendentes');
    return await response.json();
  },

  // LISTAR APROVADAS (Para o Mapa e Admin)
  listarAprovadas: async () => {
    const response = await fetch(`${API_URL}/fontes`);
    if (!response.ok) throw new Error('Erro ao buscar fontes aprovadas');
    return await response.json();
  },

  // APROVAR FONTE
  aprovar: async (id) => {
    const response = await fetch(`${API_URL}/fontes/${id}/aprovar`, { method: 'PUT' });
    if (!response.ok) throw new Error('Erro ao aprovar');
    return await response.json();
  },

  // REPROVAR / EXCLUIR FONTE
  reprovar: async (id) => {
    const response = await fetch(`${API_URL}/fontes/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Erro ao reprovar');
    return await response.json();
  }
};