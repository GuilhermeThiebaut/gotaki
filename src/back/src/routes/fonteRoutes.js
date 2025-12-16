const express = require('express');
const router = express.Router();
const fonteController = require('../controllers/fonteController');

router.post('/', fonteController.criarFonte); // Cadastrar
router.get('/pendentes', fonteController.listarPendentes); // Listar para Admin
router.get('/', fonteController.listarAprovadas); // Listar para Mapa
router.put('/:id/aprovar', fonteController.aprovarFonte); // Aprovar
router.delete('/:id', fonteController.deletarFonte); // Reprovar

module.exports = router;