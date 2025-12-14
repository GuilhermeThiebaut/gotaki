const db = require('../config/db');

exports.listarUsuarios = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Tabela_Usuario');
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
        const sql = 'INSERT INTO Tabela_Usuario (Nome, Email, Senha, Cidade, Estado) VALUES (?, ?, ?, ?, ?)';
        const [result] = await db.query(sql, [nome, email, senha, cidade, estado]);

        res.status(201).json({ message: 'Usuário criado!', id: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao criar usuário', erro: error.message });
    }
};

exports.login = async (req, res) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({ message: 'Email e senha são obrigatórios!' });
    }

    try {
        // 1. Busca usuário pelo email
        const [rows] = await db.query('SELECT * FROM Tabela_Usuario WHERE Email = ?', [email]);

        if (rows.length === 0) {
            return res.status(401).json({ message: 'Usuário não encontrado ou senha incorreta' });
        }

        const usuario = rows[0];

        // 2. Verifica a senha
        if (usuario.Senha !== senha) {
            return res.status(401).json({ message: 'Usuário não encontrado ou senha incorreta' });
        }

        // 3. Login com sucesso!
        res.json({
            message: 'Login realizado com sucesso',
            token: 'token-simulado-123456',
            usuario: {
                id: usuario.ID,
                nome: usuario.Nome,
                email: usuario.Email,
                cidade: usuario.Cidade,
                estado: usuario.Estado,
                avatarUrl: usuario.AvatarUrl // Retorna a foto se existir
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro interno no servidor' });
    }
};

// --- NOVA: BUSCAR USUÁRIO POR ID (Dados Frescos) ---
exports.buscarUsuarioPorId = async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query('SELECT ID, Nome, Email, Cidade, Estado, AvatarUrl FROM Tabela_Usuario WHERE ID = ?', [id]);

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao buscar usuário' });
    }
};

// --- NOVA: ATUALIZAR USUÁRIO (COM UPLOAD) ---
exports.atualizarUsuario = async (req, res) => {
    const { id } = req.params;
    const { nome, cidade, estado, email } = req.body;
    let avatarUrl = null;

    // Se o multer processou um arquivo, pegamos o caminho dele
    if (req.file) {
        // Salva o caminho relativo (ex: /uploads/123456-foto.jpg)
        avatarUrl = `/uploads/${req.file.filename}`;
    }

    try {
        // Monta a query dinamicamente
        let sql, params;

        if (avatarUrl) {
            sql = 'UPDATE Tabela_Usuario SET Nome=?, Email=?, Cidade=?, Estado=?, AvatarUrl=? WHERE ID=?';
            params = [nome, email, cidade, estado, avatarUrl, id];
        } else {
            sql = 'UPDATE Tabela_Usuario SET Nome=?, Email=?, Cidade=?, Estado=? WHERE ID=?';
            params = [nome, email, cidade, estado, id];
        }

        await db.query(sql, params);

        // Retorna os dados atualizados para o frontend atualizar a tela na hora
        res.json({ message: 'Perfil atualizado!', avatarUrl });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao atualizar perfil' });
    }
};