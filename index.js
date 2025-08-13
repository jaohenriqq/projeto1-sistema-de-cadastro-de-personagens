const Personagem = require("./class/Personagem")

const Personagem1 = new Personagem('God of shit', 'Pedreiro' ,200 )
const Personagem2 = new Personagem('Mano Klethin', 'Engenheiro Civil' ,200 )
const Personagem3 = new Personagem('Cleiton Rasta', 'Agricultor' ,200 )


Personagem1.atacar()
Personagem1.mostrarInfo()

Personagem2.atacar()
Personagem2.mostrarInfo()

Personagem3.atacar()
Personagem3.mostrarInfo()