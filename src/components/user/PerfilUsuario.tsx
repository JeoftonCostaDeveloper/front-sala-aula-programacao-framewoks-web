import React, { useState } from "react";
interface Usuario {
  id: number;
  nome: string;
  email: string;
}

function PerfilUsuario() {
  const [ usuario, setUsuario]  = useState<Usuario[] | null>(null);

  const carregarUsuario = () => {
    setTimeout(() => {
      setUsuario({
        id: 1,
        nome: "Fernando",
        email: "fernando@teste",
      });
    }, 2000);
  };
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", margin: "10px" }}>
      <h3>Perfil do Usuário</h3>
      <button onClick={carregarUsuario}>Carregar</button>

      {usuario ? (
        <div>
          <p>Nome: {usuario.nome}</p>
          <p>Email: {usuario.email}</p>
        </div>
      ) : (
        <div>
          <p>Usuário não cadastrado</p>
        </div>
      )}
    </div>
  );
}

export default PerfilUsuario;
