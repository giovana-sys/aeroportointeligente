class Aeronave {

    /**
     * @param {string} modelo - Modelo do avião
     * @param {number} capacidade - Quantidade de passageiros
     * @param {number} cargaMaxima - Peso máximo de carga
     */
    constructor(modelo, capacidade, cargaMaxima) {
        this.modelo = modelo;
        this.capacidade = capacidade;
        this.cargaMaxima = cargaMaxima;

        this.passageiros = 0;
    }

    embarcarPassageiro() {
        this.passageiros++;
    }

    estaCheia() {
        return this.passageiros >= this.capacidade;
    }
}
