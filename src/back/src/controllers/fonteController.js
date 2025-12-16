const db = require('../config/db');

exports.criarFonte = async (req, res) => {
    const { nome, descricao, latitude, longitude, usuarioId } = req.body;

    if (!nome || !latitude || !longitude) {
        return res.status(400).json({ message: 'Nome e localização são obrigatórios!' });
    }

    try {
        const sql = 'INSERT INTO tabela_fontes (Nome, Descricao, Latitude, Longitude, UsuarioID, Status) VALUES (?, ?, ?, ?, ?, "pendente")';
        const [result] = await db.query(sql, [nome, descricao, latitude, longitude, usuarioId]);
        res.status(201).json({ message: 'Fonte enviada para análise!', id: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao cadastrar fonte.' });
    }
};

exports.listarPendentes = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM tabela_fontes WHERE Status = "pendente"');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar fontes.' });
    }
};


exports.listarAprovadas = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM tabela_fontes WHERE Status = "aprovado"');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar fontes.' });
    }
};


exports.aprovarFonte = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('UPDATE tabela_fontes SET Status = "aprovado" WHERE ID = ?', [id]);
        res.json({ message: 'Fonte aprovada com sucesso!' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao aprovar fonte.' });
    }
};

exports.deletarFonte = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM tabela_fontes WHERE ID = ?', [id]);
        res.json({ message: 'Fonte removida.' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao remover fonte.' });
    }
};