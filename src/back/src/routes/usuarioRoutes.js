const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// --- CONFIGURAÇÃO DO MULTER (UPLOAD) ---
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = 'uploads/';
        // Cria a pasta se não existir
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath);
        }
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        // Nome único: timestamp + extensão original
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Rotas Existentes
router.get('/', usuarioController.listarUsuarios);
router.post('/', usuarioController.criarUsuario);
router.post('/login', usuarioController.login);

// --- NOVAS ROTAS ---
// Buscar dados atualizados do banco (GET /api/usuarios/:id)
router.get('/:id', usuarioController.buscarUsuarioPorId);

// Atualizar perfil com foto (PUT /api/usuarios/:id)
router.put('/:id', upload.single('foto'), usuarioController.atualizarUsuario);

module.exports = router;