class Bagagem {

    /**
     * @param {number} peso - Peso da bagagem em kg
     * @param {string} tipo - Tipo da bagagem (mão ou despachada)
     * @param {object} dono - Passageiro dono da bagagem
     */
    constructor(peso, tipo, dono) {
        this.peso = peso;
        this.tipo = tipo;
        this.dono = dono;

        this.status = "não despachada";
    }

    despachar() {
        this.status = "despachada";
        console.log("Bagagem despachada com sucesso.");
    }

    verificarPeso() {
        if (this.peso > 23) {
            console.log("Bagagem com excesso de peso!");
        } else {
            console.log("Peso dentro do limite.");
        }
    }
}
