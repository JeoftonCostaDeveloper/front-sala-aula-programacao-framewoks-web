import React from 'react';
import './App.css';
import Saudacao from './components/Saudacao';
// import ContadorClasse from './components/ContadorClasse';
// import Contador from './components/Contador';
import PerfilUsuario from './components/user/PerfilUsuario';

function App() {
  return (    
    <div className="App">
      <Saudacao nome='Jeofton' />
      {/* <Saudacao nome='Jeofton' />
      <Saudacao nome='Jeofton' />
      <Saudacao nome='Jeofton' /> */}
      {/* <ContadorClasse />
      <Contador /> */}
      <PerfilUsuario />
    </div>
  );
}

export default App;
