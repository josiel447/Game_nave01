
function Animacao(context) {
    this.context = context;
    this.sprites = [];
    this.processamentos = []; // Adicionado (Cap. 7)
    this.ligado = false;
    
    // Para animação cronometrada (Cap. 8) 
    this.ultimoCiclo = 0;
    this.decorrido = 0;

    // Listas de exclusão (Cap. 7) 
    this.spritesExcluir = [];
    this.processamentosExcluir = [];
}

Animacao.prototype = {
    novoSprite: function(sprite) {
        this.sprites.push(sprite);
        sprite.animacao = this; 
    },

    novoProcessamento: function(processamento) { // Adicionado (Cap. 7) 
        this.processamentos.push(processamento);
        processamento.animacao = this; 
    },

    // Adicionado (Cap. 7) 
    excluirSprite: function(sprite) {
        this.spritesExcluir.push(sprite);
    },

    // Adicionado (Cap. 7) 
    excluirProcessamento: function(processamento) {
        this.processamentosExcluir.push(processamento);
    },

    // Processa a lista de exclusão no final do ciclo (Cap. 7) 
    processarExclusoes: function() {
        var novoSprites = [];
        var novoProcessamentos = [];

        // Filtra os sprites para o novo array 
        for (var i in this.sprites) {
            if (this.spritesExcluir.indexOf(this.sprites[i]) == -1) {
                novoSprites.push(this.sprites[i]);
            }
        }
        
        // Filtra os processamentos para o novo array 
        for (var i in this.processamentos) {
            if (this.processamentosExcluir.indexOf(this.processamentos[i]) == -1) {
                novoProcessamentos.push(this.processamentos[i]);
            }
        }

        // Substitui os arrays antigos 
        this.sprites = novoSprites;
        this.processamentos = novoProcessamentos;

        // Limpa as listas de exclusão 
        this.spritesExcluir = [];
        this.processamentosExcluir = [];
    },

    ligar: function() {
        this.ligado = true;
        this.ultimoCiclo = 0; // Reseta o tempo para animação cronometrada (Cap. 8) 
        this.proximoFrame();
    },

    desligar: function() {
        this.ligado = false;
    },

    proximoFrame: function() {
        if (!this.ligado) return;

        var agora = new Date().getTime(); // Tempo atual em milissegundos 
        if (this.ultimoCiclo == 0) this.ultimoCiclo = agora;
        this.decorrido = agora - this.ultimoCiclo; // Tempo decorrido 

        // Limpar tela: Comentado pois o Fundo já cobre a área 
        // this.limparTela();

        // Atualizar o estado dos sprites 
        for (var i in this.sprites) {
            this.sprites[i].atualizar();
        }

        // Desenhar os sprites 
        for (var i in this.sprites) {
            this.sprites[i].desenhar();
        }

        // Processamentos gerais 
        for (var i in this.processamentos) {
            this.processamentos[i].processar();
        }

        // Processar exclusões 
        this.processarExclusoes(); 
        
        // Atualizar o tempo do último ciclo 
        this.ultimoCiclo = agora;

        var animacao = this;
        requestAnimationFrame(function() {
            animacao.proximoFrame();
        });
    }
};