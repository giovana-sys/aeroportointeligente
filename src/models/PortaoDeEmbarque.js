class PortaoEmbarque {

    /**
     * @param {number} numero - Número do portão
     */
    constructor(numero) {
        this.numero = numero;

        this.status = "fechado";
        this.vooAtual = null;
    }

    abrirPortao() {
        this.status = "aberto";
        console.log(`Portão ${this.numero} aberto.`);
    }

    fecharPortao() {
        this.status = "fechado";
        console.log(`Portão ${this.numero} fechado.`);
    }

    definirVoo(voo) {
        this.vooAtual = voo;
    }
}
