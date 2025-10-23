function Painel(context, nave) {
    this.context = context;
    this.nave = nave;
    this.pontuacao = 0; // Pontuação (Cap. 8) [cite: 2605]

    // Usaremos a primeira imagem da nave para o ícone de vidas [cite: 2600]
    this.spritesheet = new Spritesheet(context, nave.imagem, 3, 2);
    this.spritesheet.linha = 0;
    this.spritesheet.coluna = 0;
}

Painel.prototype = {
    // Interface de sprite
    atualizar: function() {
        // Nada a fazer
    },

    desenhar: function() {
        var ctx = this.context;

        // Desenhar vidas (Naves) 
        var x = 20;
        var y = 60;

        ctx.save();
        ctx.scale(0.5, 0.5); // Reduz o tamanho do desenho pela metade 

        for (var i = 1; i <= this.nave.vidasExtras; i++) {
            this.spritesheet.desenhar(x, y);
            x += 40; // Espaçamento entre ícones 
        }

        ctx.restore(); // Restaura a escala original 

        // Desenhar Pontuação (Score) 
        ctx.save();
        ctx.fillStyle = 'white';
        ctx.font = '18px sans-serif';
        ctx.fillText(this.pontuacao, 100, 27);
        ctx.restore();
    }
};