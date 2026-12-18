const herois = [
    {name: 'Frodo', xp: 8000}, 
    {name: 'Sam', xp: 5500}, 
    {name: 'Merry', xp: 1300}, 
    {name: 'Pippin', xp: 2400}
];

for (const heroi of herois) {
    
    let level;

    if (heroi.xp <= 1000) {
        level = 'Ferro';
    } else if (heroi.xp <= 2000) {
        level = 'Bronze';
    } else if (heroi.xp <= 5000) {
        level = 'Prata';
    } else if (heroi.xp <= 7000) {
        level = 'Ouro';
    } else if (heroi.xp <= 8000) {
        level = 'Platina';
    } else if (heroi.xp <= 9000) {
        level = 'Ascendente';
    } else if (heroi.xp <= 10000) {
        level = 'Imortal';
    } else {
        level = 'Radiante';
    }
    console.log(`O herói de nome ${heroi.name} está no nível de ${level}`); 
}

 // Exibe o nível do herói no console
