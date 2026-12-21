/*Instruções para entrega

# 3️⃣ Escrevendo as classes de um Jogo

**O Que deve ser utilizado**

- Variáveis
- Operadores
- Laços de repetição
- Estruturas de decisões
- Funções
- Classes e Objetos

## Objetivo:

Crie uma classe generica que represente um herói de uma aventura e que possua as seguintes propriedades:

- nome
- idade
- tipo (ex: guerreiro, mago, monge, ninja )

além disso, deve ter um método chamado atacar que deve atender os seguientes requisitos:

- exibir a mensagem: "o {tipo} atacou usando {ataque}")
- aonde o {tipo} deve ser concatenando o tipo que está na propriedade da classe
- e no {ataque} deve seguir uma descrição diferente conforme o tipo, seguindo a tabela abaixo:

se mago -> no ataque exibir (usou magia)
se guerreiro -> no ataque exibir (usou espada)
se monge -> no ataque exibir (usou artes marciais)
se ninja -> no ataque exibir (usou shuriken)

## Saída

Ao final deve se exibir uma mensagem:

- "o {tipo} atacou usando {ataque}"
  ex: mago atacou usando magia
  guerreiro atacou usando espada */

class hero {
    constructor (name, xp, type, strength, defense) {
        this.name = name;
        this.xp = xp;
        this.type = type;
        this.strength = strength;
        this.defense = defense;
    }
    
    attack() {
        let attackDescription = "";

        switch (this.type) {
            case "mago":
                attackDescription = "magia";
                break;
            case "guerreiro":
                attackDescription = "espada";
                break;
            case "monge":
                attackDescription = "artes marciais";
                break;
            case "ninja":
                attackDescription = "shuriken";
                break;
            default:
                attackDescription = "um ataque desconhecido";
        }

        console.log(`o ${this.type} atacou usando ${attackDescription}`);
    }

    defend() {
        console.log(`o ${this.type} está se defendendo com ${this.defense}`);
    }
}

let hero1 = new hero("Arthas", 100, "guerreiro", 50, "escudo");
hero1.attack(); // Output: o guerreiro atacou usando espada
hero1.defend(); // Output: o guerreiro está se defendendo com escudo

let hero2 = new hero("Merlin", 80, "mago", 30, "varinha");
hero2.attack(); // Output: o mago atacou usando magia
hero2.defend(); // Output: o mago está se defendendo com varinha

let hero3 = new hero("Li Mei", 90, "monge", 40, "cajado");
hero3.attack(); // Output: o monge atacou usando artes marciais
hero3.defend(); // Output: o monge está se defendendo com cajado

let hero4 = new hero("Hattori", 70, "ninja", 60, "kunai");
hero4.attack(); // Output: o ninja atacou usando shuriken
hero4.defend(); // Output: o ninja está se defendendo com kunai 