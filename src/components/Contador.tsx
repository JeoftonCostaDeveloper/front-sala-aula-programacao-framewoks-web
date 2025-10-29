import { useState } from "react";

function Contador() {
    const [contagem, setContagem] = useState(0);
    return (
        <div>
            <p>Você clicou {contagem} vezes.</p>
            <button onClick={() => setContagem(contagem + 1)}>Clique Aqui</button>
        </div>
    )
}
export default Contador;