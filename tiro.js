// Som (Cap. 8) 
var SOM_TIRO = new Audio();
SOM_TIRO.src = 'audio/gunshot-Tiro.mp3';
SOM_TIRO.volume = 0.1;
SOM_TIRO.load();

function Tiro(context, nave) {
    this.context = context;
    this.nave = nave;

    // Dimensões e posição (ajustadas para o centro da nave) 
    this.largura = 3; 
    this.altura = 10;
    this.x = nave.x + 24; // 48 (largura da nave) / 2
    this.y = nave.y - this.altura;
    
    this.velocidade = 500; // Pixels por segundo (Cap. 8)
    this.cor = 'red'; // Cor do tiro 
    
    // Toca o som 
    SOM_TIRO.currentTime = 0.0; 
    SOM_TIRO.play();
}

Tiro.prototype = {
    // Interface de sprite
    atualizar: function() {
        var incremento = this.velocidade * this.animacao.decorrido / 1000;
        this.y -= incremento; // O tiro sobe
        
        // Excluir o tiro se sumir da tela (Cap. 7) 
        if (this.y < -this.altura) {
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
        }
    },

    desenhar: function() {
        var ctx = this.context;
        ctx.save();
        ctx.fillStyle = this.cor;
        ctx.fillRect(this.x, this.y, this.largura, this.altura);
        ctx.restore();
    },

    // Interface de colisão (Cap. 7)
    retangulosColisao: function() {
        // O tiro é retangular 
        return [
            { x: this.x, y: this.y, largura: this.largura, altura: this.altura }
        ];
    },

    colidiuCom: function(outro) {
        // (Será tratado pela classe Ovni e pelo tratador geral de colisões)
    }
};