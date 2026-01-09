//contador de vitórias e derrotas do jogador (altere esses valores para testar diferentes resultados)
let vitoriaJogador = 100;
let derrotaJogador = 5;

//função para calcular o saldo de vitórias e derrotas
function calcularResultado(vitoria, derrota) {
    return vitoria - derrota;
}

//função para determinar o rank do jogador com base no saldo de vitórias e derrotas
function rankearJogador() {
    switch (true) {
        case calcularResultado(vitoriaJogador, derrotaJogador) >= 0 && calcularResultado(vitoriaJogador, derrotaJogador) <= 10:
            return "Ferro";
            break;
        case calcularResultado(vitoriaJogador, derrotaJogador) >= 11 && calcularResultado(vitoriaJogador, derrotaJogador) <= 20:
            return "Bronze";
            break;
        case calcularResultado(vitoriaJogador, derrotaJogador) >= 21 && calcularResultado(vitoriaJogador, derrotaJogador) <= 50:
            return "Prata";
            break;
        case calcularResultado(vitoriaJogador, derrotaJogador) >= 51 && calcularResultado(vitoriaJogador, derrotaJogador) <= 80:
            return "Ouro";
            break;
        case calcularResultado(vitoriaJogador, derrotaJogador) >= 81 && calcularResultado(vitoriaJogador, derrotaJogador) <= 90:
            return "Diamante";
            break;
        case calcularResultado(vitoriaJogador, derrotaJogador) >= 91 && calcularResultado(vitoriaJogador, derrotaJogador) <= 100:
            return "Lendário";
            break;
        case calcularResultado(vitoriaJogador, derrotaJogador) >= 101:
            return "Imortal";
            break
        default:
            return "Sem Rank";
            break;
    }
}

//exibir a mensagem final com o saldo de vitórias e derrotas e o rank do jogador
console.log("O Herói tem de saldo de " + calcularResultado(vitoriaJogador, derrotaJogador) + " vitórias e está no nível de " + rankearJogador() + ".");