// Códigos de teclas 
var SETA_ESQUERDA = 37;
var SETA_ACIMA = 38; 
var SETA_DIREITA = 39;
var SETA_ABAIXO = 40; 
var ESPACO = 32;
var ENTER = 13; 

// --- NOVAS TECLAS ADICIONADAS ---
var TECLA_W = 87;
var TECLA_A = 65;
var TECLA_S = 83;
var TECLA_D = 68;
// ---------------------------------

function Teclado(elemento) {
    this.elemento = elemento;
    this.pressionadas = []; // Teclas para movimento contínuo 
    this.disparadas = []; // Para detectar somente o primeiro keydown 
    this.funcoesDisparo = []; // Callback para disparo 

    var teclado = this;

    // Evento keydown: registra o estado e trata o disparo único
    elemento.addEventListener('keydown', function(evento) {
        var tecla = evento.keyCode;
        teclado.pressionadas[tecla] = true;

        // Disparo: Somente se for o primeiro keydown 
        if (teclado.funcoesDisparo[tecla] && !teclado.disparadas[tecla]) {
            teclado.disparadas[tecla] = true;
            teclado.funcoesDisparo[tecla](); // Chama a função associada 
        }
    });

    // Evento keyup: registra o estado e reseta o estado de disparo 
    elemento.addEventListener('keyup', function(evento) {
        teclado.pressionadas[evento.keyCode] = false;
        teclado.disparadas[evento.keyCode] = false; // Permite novo disparo 
    });
}

Teclado.prototype = {
    pressionada: function(tecla) {
        return this.pressionadas[tecla]; // Verifica se está pressionada 
    },

    disparou: function(tecla, callback) {
        this.funcoesDisparo[tecla] = callback; // Associa uma função ao keydown 
    }
};