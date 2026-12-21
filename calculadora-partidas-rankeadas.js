const jogadores = [
    {nome: 'Frodo', vitorias: 155, derrotas: 5},
    {nome: 'Sam', vitorias: 15, derrotas: 5},
    {nome: 'Merry', vitorias: 25, derrotas: 10},
    {nome: 'Pippin', vitorias: 55, derrotas: 20},
]

function calcularRanqueadas(vitorias, derrotas) {
    return vitorias - derrotas;
}

function determinarNivel(saldoVitorias) {
    if (saldoVitorias <= 10) {
        return 'Ferro';
    } else if (saldoVitorias <= 20) {
        return 'Bronze';
    } else if (saldoVitorias <= 50) {
        return 'Prata';
    } else if (saldoVitorias <= 80) {
        return 'Ouro';
    } else if (saldoVitorias <= 90) {
        return 'Diamante';
    } else if (saldoVitorias <= 100) {
        return 'Lendário';
    } else {
        return 'Imortal';
    }
}

for (const jogador of jogadores) {
    const saldoVitorias = calcularRanqueadas(jogador.vitorias, jogador.derrotas);
    const nivel = determinarNivel(saldoVitorias);
    console.log(`O Herói de nome ${jogador.nome} tem de saldo de ${saldoVitorias} está no nível de ${nivel}`);
}