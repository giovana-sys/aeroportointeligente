class Passageiro {
    constructor(nome, cpf, dataNascimento) {
        this.nome = nome; 
        this.cpf = cpf; 
        this.dataNascimento = dataNascimento; 
        this.estaNoEmbarque = false; 
    }

    realizarCheckInSeguranca() {
        this.estaNoEmbarque = true;
        console.log(this.nome + " passou pelo Raio-X e está na área de embarque.");
    }

    corrigirNome(novoNome) {
        this.nome = novoNome;
        console.log("Nome atualizado para: " + this.nome);
    }
}
