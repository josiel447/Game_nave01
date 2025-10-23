
function Fundo(context, imagem) {
    this.context = context;
    this.imagem = imagem;
    this.velocidade = 0;
    this.posicaoEmenda = 0; // Posição para emendar a imagem 
}

Fundo.prototype = {
    // Implementa a interface de sprite para a animação
    atualizar: function() {
        // Fórmula de animação cronometrada: velocidade * tempoDecorrido / 1000 
        var incremento = this.velocidade * this.animacao.decorrido / 1000;
        this.posicaoEmenda += incremento; // Atualizar a posição de emenda 

        // Se a imagem de cima desceu além do Canvas, voltar para o topo 
        if (this.posicaoEmenda > this.imagem.height) {
            this.posicaoEmenda = 0;
        }
    },

    desenhar: function() {
        var img = this.imagem;
        
        // Primeira cópia (acima do Canvas) 
        var posicaoY = this.posicaoEmenda - img.height;
        this.context.drawImage(img, 0, posicaoY, img.width, img.height);
        
        // Segunda cópia (dentro do Canvas) 
        posicaoY = this.posicaoEmenda;
        this.context.drawImage(img, 0, posicaoY, img.width, img.height);
    }
};