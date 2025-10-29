import React from "react";

interface SaudacaoProps {
    "nome": string;
}

const Saudacao: React.FC<SaudacaoProps> = ({nome}) => {
    return (
        <div>Olá <strong>{nome}</strong>. Seja bem vindo ao Universo React</div>
    )
}

export default Saudacao;