class TorreControle {

    constructor() {
        this.voos = [];
        this.aeronaves = [];
    }
    adicionarVoo(voo) {
        this.voos.push(voo);
    }

    autorizarDecolagem(voo) {
        console.log(`Decolagem autorizada para o voo ${voo}`);
    }

    autorizarPouso(voo) {
        console.log(`Pouso autorizado para o voo ${voo}`);
    }
}
