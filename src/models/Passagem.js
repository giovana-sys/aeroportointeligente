class Passagem {

    /**
     * Construtor da passagem
     * @param {string} codigo - Código único da passagem
     * @param {object} passageiro - Objeto do tipo Passageiro
     * @param {string} voo - Número do voo
     * @param {string} assento - Número do assento
     */
    constructor(codigo, passageiro, voo, assento) {
        this.codigo = codigo;
        this.passageiro = passageiro;
        this.voo = voo;
        this.assento = assento;

        this.status = "emitida";
    }

    cancelar() {
        this.status = "cancelada";
        console.log(`Passagem ${this.codigo} foi cancelada.`);
    }

    alterarAssento(novoAssento) {
        this.assento = novoAssento;
        console.log(`Assento alterado para ${this.assento}`);
    }
}

