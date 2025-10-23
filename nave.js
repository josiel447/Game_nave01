// Códigos de direção (para a Nave lembrar para que lado estava virada)
var DIRECAO_ESQUERDA = 1;
var DIRECAO_DIREITA = 2;

function Nave(context, teclado, imagem, imgExplosao) { // Recebe imagem da explosão (Cap. 8) 
    this.context = context;
    this.teclado = teclado;
    this.imagem = imagem;
    this.imgExplosao = imgExplosao; 
    
    // Spritesheet 
    this.spritesheet = new Spritesheet(context, imagem, 3, 2); // 3 linhas, 2 colunas 
    this.spritesheet.linha = 0; // Padrão: parada
    this.spritesheet.intervalo = 100;

    // Atributos
    this.x = 0;
    this.y = 0;
    this.velocidade = 0; // Velocidade em pixels por segundo (Cap. 8) 
    this.direcao = DIRECAO_DIREITA;
    this.vidasExtras = 5; // Vidas extras (Cap. 8) 
    this.acabaramVidas = null; // Callback 
}

Nave.prototype = {
    posicionar: function() { // Método para reposicionar a nave (Cap. 8) 
        var canvas = this.context.canvas;
        this.x = canvas.width / 2 - 24; // 48 / 2
        this.y = canvas.height - 48; // Altura da nave
    },
    
    atualizar: function() {
        var incremento = this.velocidade * this.animacao.decorrido / 1000; // Animação cronometrada 
        
        // --- LÓGICA DE MOVIMENTO MODIFICADA ---
        
        // Movimento horizontal
        if ( (this.teclado.pressionada(SETA_ESQUERDA) || this.teclado.pressionada(TECLA_A)) && this.x > 0) {
            this.x -= incremento;
            this.spritesheet.linha = 1; // Linha da spritesheet para 'movendo para esquerda' 
        } else if ( (this.teclado.pressionada(SETA_DIREITA) || this.teclado.pressionada(TECLA_D)) && 
                   this.x < this.context.canvas.width - 48) { // 48 é a largura da nave 
            this.x += incremento;
            this.spritesheet.linha = 2; // Linha da spritesheet para 'movendo para direita' 
        } else {
            this.spritesheet.linha = 0; // Parada
        }

        // Movimento vertical
        if ( (this.teclado.pressionada(SETA_ACIMA) || this.teclado.pressionada(TECLA_W)) && this.y > 0) {
            this.y -= incremento;
        }
        if ( (this.teclado.pressionada(SETA_ABAIXO) || this.teclado.pressionada(TECLA_S)) && 
            this.y < this.context.canvas.height - 48) { // 48 é a altura da nave 
            this.y += incremento;
        }
        // -----------------------------------------

        this.spritesheet.proximoQuadro();
    },

    desenhar: function() {
        this.spritesheet.desenhar(this.x, this.y);
    },

    
    atirar: function() {
        // --- 1. Tiro do Meio (Original) ---
        // Este tiro usa a lógica padrão do 'tiro.js' para se centralizar
        var tiroMeio = new Tiro(this.context, this); //
        
        // --- 2. Tiro da Asa Esquerda ---
        var tiro1 = new Tiro(this.context, this);
        // Posição baseada no retângulo da asa esquerda
        tiro1.x = this.x + 9; 

        // --- 3. Tiro da Asa Direita ---
        var tiro2 = new Tiro(this.context, this);
        // Posição baseada no retângulo da asa direita
        tiro2.x = this.x + 39; 
        
        // Adiciona os TRÊS tiros na animação e no colisor
        this.animacao.novoSprite(tiroMeio);
        this.colisor.novoSprite(tiroMeio); //

        this.animacao.novoSprite(tiro1);
        this.colisor.novoSprite(tiro1);

        this.animacao.novoSprite(tiro2);
        this.colisor.novoSprite(tiro2);
    },

    // Interface de colisão (Cap. 7)
    retangulosColisao: function() {
        // Retângulos para o corpo e asas da nave (para colisão precisa) 
        var rets = [
            { x: this.x + 1, y: this.y + 25, largura: 15, altura: 17 }, // Asa Esquerda
            { x: this.x + 17, y: this.y + 3, largura: 14, altura: 33 }, // Corpo
            { x: this.x + 32, y: this.y + 25, largura: 15, altura: 17 }  // Asa Direita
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
        // Colisão com OVNI 
        if (outro instanceof Ovni) {
            // Excluir a nave e o OVNI (Cap. 8) 
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);

            // Criar explosões 
            var exp1 = new Explosao(this.context, this.imgExplosao, this.x, this.y);
            var exp2 = new Explosao(this.context, this.imgExplosao, outro.x, outro.y);

            this.animacao.novoSprite(exp1);
            this.animacao.novoSprite(exp2);

            var nave = this;
            exp1.fimDaExplosao = function() { // Callback para o fim da explosão 
                nave.vidasExtras--; // Decrementa a vida 
                if (nave.vidasExtras < 0) {
                    if (nave.acabaramVidas) nave.acabaramVidas(); // Chama o Game Over 
                } else {
                    // Reposicionar a nave e recolocar no engine 
                    nave.colisor.novoSprite(nave);
                    nave.animacao.novoSprite(nave);
                    nave.posicionar();
                }
            };
        }
    }
};