const express = require('express');
const cors = require('cors');
require('dotenv').config();


const usuarioRoutes = require('./src/routes/usuarioRoutes');
const fonteRoutes = require('./src/routes/fonteRoutes');


const app = express();
const PORT = process.env.PORT || 3001;


app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('API do GoTaki Online na Azure! 💧');
});


app.use('/api/usuarios', usuarioRoutes);
app.use('/api/fontes', fonteRoutes);


app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});