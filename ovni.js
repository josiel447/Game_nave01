// Som (Cap. 8) 
var SOM_EXPLOSAO = new Audio();
SOM_EXPLOSAO.src = 'audio/explosion-42132.mp3';
SOM_EXPLOSAO.volume = 0.1;
SOM_EXPLOSAO.load();

function Ovni(context, imagem, imgExplosao) { // Recebe imagem da explosão
    this.context = context;
    this.imagem = imagem;
    this.imgExplosao = imgExplosao;
    this.x = 0;
    this.y = 0;
    this.velocidade = 0; // Pixels por segundo (Cap. 8)
}

Ovni.prototype = {
    // Interface de sprite
    atualizar: function() {
        var incremento = this.velocidade * this.animacao.decorrido / 1000;
        this.y += incremento; // O OVNI desce 
        // Excluir o OVNI se sumir da tela (Cap. 7) 
        if (this.y > this.context.canvas.height) {
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
        }
    },

    desenhar: function() {
        var ctx = this.context;
        var img = this.imagem;
        ctx.drawImage(img, this.x, this.y, img.width, img.height); // Desenha a imagem 
    },

    // Interface de colisão (Cap. 7)
    retangulosColisao: function() {
        // Retângulos para o OVNI 
        var rets = [
            { x: this.x + 20, y: this.y + 1, largura: 25, altura: 10 },
            { x: this.x + 2, y: this.y + 11, largura: 60, altura: 12 },
            { x: this.x + 20, y: this.y + 23, largura: 25, altura: 7 }
        ];

        // CÓDIGO DE DESENHO DOS RETÂNGULOS (OPCIONAL, APENAS PARA DEBUG)
        /*var ctx = this.context;
        for (var i in rets) {
            ctx.save();
            ctx.strokeStyle = 'yellow';
            ctx.strokeRect(rets[i].x, rets[i].y, rets[i].largura, rets[i].altura);
            ctx.restore();
        }*/
        
        return rets;
    },

    colidiuCom: function(outro) {
        // Colisão com Tiro (Cap. 7) 
        if (outro instanceof Tiro) {
            // Toca som [cite: 2554]
            SOM_EXPLOSAO.currentTime = 0.0;
            SOM_EXPLOSAO.play();

            // Criar a explosão 
            var explosao = new Explosao(this.context, this.imgExplosao, this.x, this.y);
            this.animacao.novoSprite(explosao);

            // Excluir o OVNI e o Tiro 
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);
        }
    }
};