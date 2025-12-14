const express = require('express');
const cors = require('cors');
const path = require('path'); // Importante para lidar com caminhos de arquivos
require('dotenv').config();

const usuarioRoutes = require('./src/routes/usuarioRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
    origin: ['https://icy-flower-0eda16e0f.3.azurestaticapps.net', 'http://localhost:5173'], // Aceita seu site e o local
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// --- CONFIGURAÇÃO PARA SERVIR IMAGENS (UPLOAD) ---
// Isso permite que o frontend acesse as fotos em http://seusite/uploads/nome-do-arquivo.jpg
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Rota de Teste (Raiz)
app.get('/', (req, res) => {
    res.send('API do GoTaki rodando na Nuvem! 💧');
});

// Rotas da API
app.use('/api/usuarios', usuarioRoutes);

// --- ROTA DE EMERGÊNCIA PARA CRIAR A COLUNA ---
const db = require('./src/config/db'); // Certifique-se que o caminho está certo para o seu db.js

app.get('/fix-db', async (req, res) => {
    try {
        await db.query("ALTER TABLE Tabela_Usuario ADD COLUMN AvatarUrl VARCHAR(255)");
        res.send("<h1>SUCESSO! Coluna AvatarUrl criada. Pode apagar essa rota agora.</h1>");
    } catch (error) {
        // Se der erro dizendo que 'Duplicate column name', é porque já existe, então está tudo bem.
        res.send(`<h1>Erro (ou já existe): ${error.message}</h1>`);
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});