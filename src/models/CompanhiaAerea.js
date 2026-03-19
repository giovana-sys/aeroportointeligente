class CompanhiaAerea {

    /**
     * @param {string} nome - Nome da empresa
     * @param {string} codigo - Código da companhia
     */
    constructor(nome, codigo) {
        this.nome = nome;
        this.codigo = codigo;
        this.aeronaves = [];
    }

    
    adicionarAeronave(aeronave) {
        this.aeronaves.push(aeronave);
        console.log("Aeronave adicionada.");
    }

    listarAeronaves() {
        console.log(this.aeronaves);
    }
}

