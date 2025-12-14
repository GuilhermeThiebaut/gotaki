import React from 'react';
import './Home.css';
import logo from '../../assets/Gotaki-Branca.png';

// Recebe as funções de navegação do App.jsx
function Home({ aoClicarEntrar, aoClicarLogin }) {
  return (
    <div className="pagina-mobile home-container">

      <div className="logo-area">
        <img src={logo} alt="Logo GoTaki" className="logo" />
      </div>

      <div className="button-area">
        {/* Adicionei apenas o onClick para ligar as telas */}
        <button className="btn-primary" onClick={aoClicarEntrar}>ENCONTRAR FONTES</button>
        <button className="btn-secondary" onClick={aoClicarLogin}>LOGIN</button>
      </div>

      <footer className="footer">
        <p>© Copyright 2025</p>
      </footer>

    </div>
  );
}

export default Home;