
function Explosao(context, imagem, x, y) {
    this.context = context;
    this.imagem = imagem;

    // Spritesheet: 1 linha e 5 colunas 
    this.spritesheet = new Spritesheet(context, imagem, 1, 5);
    this.spritesheet.intervalo = 75; // Intervalo de animação 
    
    this.x = x;
    this.y = y;
    
    this.fimDaExplosao = null; // Callback 

    var explosao = this;
    this.spritesheet.fimDoCiclo = function() { // Notificação da Spritesheet 
        explosao.animacao.excluirSprite(explosao);
        if (explosao.fimDaExplosao) explosao.fimDaExplosao(); // Avisa que terminou 
    };
}

Explosao.prototype = {
    // Interface de sprite
    atualizar: function() {
        // Nada a fazer
    },

    desenhar: function() {
        this.spritesheet.desenhar(this.x, this.y);
        this.spritesheet.proximoQuadro(); // Anima a explosão 
    }
};