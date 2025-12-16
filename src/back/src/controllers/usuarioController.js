// Arquivo: src/back/src/controllers/usuarioController.js
const db = require('../config/db');

exports.listarUsuarios = async (req, res) => {
    try {
        // CORRIGIDO: tabela_usuario (minúsculo)
        const [rows] = await db.query('SELECT * FROM tabela_usuario');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao buscar usuários' });
    }
};

exports.criarUsuario = async (req, res) => {
    const { nome, email, senha, cidade, estado } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({ message: 'Dados incompletos!' });
    }

    try {
        // CORRIGIDO: tabela_usuario (minúsculo)
        const sql = 'INSERT INTO tabela_usuario (Nome, Email, Senha, Cidade, Estado) VALUES (?, ?, ?, ?, ?)';
        const [result] = await db.query(sql, [nome, email, senha, cidade, estado]);

        res.status(201).json({ message: 'Usuário criado!', id: result.insertId });

    } catch (error) {
        console.error("Erro no cadastro:", error);
        // Tratamento de email duplicado
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'Este email já está cadastrado.' });
        }
        res.status(500).json({ message: 'Erro ao criar usuário' });
    }
};

exports.login = async (req, res) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({ message: 'Email e senha são obrigatórios!' });
    }

    try {
        // CORRIGIDO: tabela_usuario (minúsculo)
        const [rows] = await db.query('SELECT * FROM tabela_usuario WHERE Email = ?', [email]);

        if (rows.length === 0) {
            return res.status(401).json({ message: 'Usuário não encontrado ou senha incorreta' });
        }

        const usuario = rows[0];

        if (usuario.Senha !== senha) {
            return res.status(401).json({ message: 'Usuário não encontrado ou senha incorreta' });
        }

        res.json({
            message: 'Login realizado com sucesso',
            token: 'token-simulado-123456',
            usuario: {
                id: usuario.ID,
                nome: usuario.Nome,
                email: usuario.Email,
                cidade: usuario.Cidade,
                estado: usuario.Estado,
                avatarUrl: usuario.AvatarUrl
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro interno no servidor' });
    }
};

exports.buscarUsuarioPorId = async (req, res) => {
    const { id } = req.params;
    try {
        // CORRIGIDO: tabela_usuario (minúsculo)
        const [rows] = await db.query('SELECT ID, Nome, Email, Cidade, Estado, AvatarUrl FROM tabela_usuario WHERE ID = ?', [id]);

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao buscar usuário' });
    }
};

exports.atualizarUsuario = async (req, res) => {
    const { id } = req.params;
    const { nome, cidade, estado, email } = req.body;

    try {
        // CORRIGIDO: tabela_usuario (minúsculo)
        const sql = 'UPDATE tabela_usuario SET Nome=?, Email=?, Cidade=?, Estado=? WHERE ID=?';
        await db.query(sql, [nome, email, cidade, estado, id]);

        res.json({ message: 'Perfil atualizado!' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao atualizar perfil' });
    }
};