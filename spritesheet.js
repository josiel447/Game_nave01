function Spritesheet(context, imagem, linhas, colunas) {
    this.context = context;
    this.imagem = imagem;
    this.numLinhas = linhas;
    this.numColunas = colunas;
    this.intervalo = 0;
    this.linha = 0;
    this.coluna = 0;
    this.ultimoTempo = 0; // Para controle de tempo 
    this.fimDoCiclo = null; // Adicionado (Cap. 8) 
}

Spritesheet.prototype = {
    proximoQuadro: function() {
        var agora = new Date().getTime();
        
        if (!this.ultimoTempo) this.ultimoTempo = agora;
        
        // Se o tempo não passou, não avança 
        if (agora - this.ultimoTempo < this.intervalo) return;

        // Avança para a próxima coluna 
        if (this.coluna < this.numColunas - 1) {
            this.coluna++;
        } else {
            this.coluna = 0;
            if (this.fimDoCiclo) this.fimDoCiclo(); // Avisa que o ciclo terminou 
        }

        this.ultimoTempo = agora;
    },

    desenhar: function(x, y) {
        var larguraQuadro = this.imagem.width / this.numColunas;
        var alturaQuadro = this.imagem.height / this.numLinhas;

        var xOrigem = larguraQuadro * this.coluna;
        var yOrigem = alturaQuadro * this.linha;

        // Desenha a parte recortada (clipping) 
        this.context.drawImage(
            this.imagem,
            xOrigem, yOrigem, larguraQuadro, alturaQuadro, // Área de recorte
            x, y, larguraQuadro, alturaQuadro // Posição de desenho
        );
    }
};