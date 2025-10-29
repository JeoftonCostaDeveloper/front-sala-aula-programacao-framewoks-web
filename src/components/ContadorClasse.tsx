import React, { Component } from "react";

interface ContadorClasseProps {
    valorInicial?: number;
}

interface ContadorClasseState {
    contagem: number;
}


class ContadorClasse extends Component<ContadorClasseProps, ContadorClasseState> {
    constructor(props: ContadorClasseProps) {
        super(props);
        this.state = {
            contagem: props.valorInicial || 0 ,
        };

        this.incrementar = this.incrementar.bind(this);
    }
    componentDidMount(){
    console.log("Contador da Classe montado");
    }
    componentDidUpdate(prevProps: ContadorClasseProps, prevState: ContadorClasseState) {
        if(prevState.contagem !== this.state.contagem){
            console.log(`Contagem atualizada para: ${this.state.contagem}!`);
        }
    }
    componentWillUnmount(): void {
        console.log("Contador de Classe será desmontado.")
    }

    incrementar(){
        this.setState((prevState) => ({
            contagem: prevState.contagem + 1,
        }));
    }

    render(){
        return (
            <div style={{ border: "1px solid #ccc", padding:"15px", margin: "10px"}}>
                <h3>Contador de Classe</h3>
                <p>Contagem: {this.state.contagem}</p>
                <button onClick={this.incrementar}>Incrementar</button>
            </div>
        );
    }

}

export default ContadorClasse;
