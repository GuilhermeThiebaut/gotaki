// URL da sua API na Azure
const API_URL = "https://gotaki-api-prod-d6hhfvgag2b3eye0.canadacentral-01.azurewebsites.net/api";

// Função auxiliar de headers
const getAuthHeaders = (isMultipart = false) => {
  const token = localStorage.getItem('token');
  const headers = {
    'Authorization': `Bearer ${token}`
  };
  // Se for upload de arquivo (Multipart), NÃO definimos Content-Type manualmente
  // O navegador faz isso sozinho definindo o boundary correto
  if (!isMultipart) {
    headers['Content-Type'] = 'application/json';
  }
  return headers;
};

export const authService = {
  // LOGIN
  login: async (email, senha) => {
    try {
      const response = await fetch(`${API_URL}/usuarios/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha }),
      });

      // Proteção contra respostas não-JSON (Erros 404/500 HTML)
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

  // CADASTRO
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

  // --- NOVO: BUSCAR POR ID ---
  getUserById: async (id) => {
    const response = await fetch(`${API_URL}/usuarios/${id}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error('Erro ao buscar dados do usuário');
    return await response.json();
  },

  // --- ATUALIZADO: ATUALIZAR PERFIL (Suporta FormData) ---
  updateProfile: async (id, formData) => {
    const response = await fetch(`${API_URL}/usuarios/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(true), // true = é multipart/form-data
      body: formData,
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