class Personagem {
    #hp
    constructor(nome, classe, pontoDeVida) {
        this.nome = nome
        this.classe = classe
        this.#hp = pontoDeVida
    }

    atacar() {
        console.log(`
            ${this.nome}  fez ataque
             classe: ${this.classe}
             `)
    }

    mostrarInfo() {
        console.log(`
            NOME:${this.nome}
            CLASS:${this.classe}
            VIDA:${this.#hp}

            `)

    }

}

module.exports = Personagem

