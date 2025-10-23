
function Colisor() {
    this.sprites = [];
    this.aoColidir = null; // Tratador geral de colisões (Cap. 5) 
    this.spritesExcluir = []; // Lista de exclusão segura (Cap. 7) 
}

Colisor.prototype = {
    novoSprite: function(sprite) {
        this.sprites.push(sprite);
        sprite.colisor = this; // Referência cruzada (Cap. 7)
    },
    
    // Adicionado (Cap. 7) 
    excluirSprite: function(sprite) {
        this.spritesExcluir.push(sprite);
    },

    processarExclusoes: function() { // Adicionado (Cap. 7) 
        var novoArray = [];
        
        for (var i in this.sprites) {
            // Adiciona somente se NÃO estiver na lista de exclusão 
            if (this.spritesExcluir.indexOf(this.sprites[i]) == -1) {
                novoArray.push(this.sprites[i]);
            }
        }
        
        this.sprites = novoArray;
        this.spritesExcluir = [];
    },

    processar: function() { // Chamado pelo loop de animação 
        // Objeto para evitar testar colisões repetidas 
        var jaTestados = new Object();

        for (var i in this.sprites) {
            for (var j in this.sprites) {
                // Não colidir um sprite com ele mesmo 
                if (i == j) continue;

                var id1 = this.stringUnica(this.sprites[i]);
                var id2 = this.stringUnica(this.sprites[j]);
                
                // Inicializa os arrays de registro 
                if (!jaTestados[id1]) jaTestados[id1] = [];
                if (!jaTestados[id2]) jaTestados[id2] = [];
                
                // Teste de repetição (Cap. 5) 
                if (!(jaTestados[id1].indexOf(id2) >= 0 || jaTestados[id2].indexOf(id1) >= 0)) {
                    this.testarColisao(this.sprites[i], this.sprites[j]);
                    
                    // Registra o teste 
                    jaTestados[id1].push(id2);
                    jaTestados[id2].push(id1);
                }
            }
        }
        
        this.processarExclusoes(); // Garante que a exclusão ocorra no fim do ciclo 
    },
    
    stringUnica: function(sprite) { // Gera uma string única baseada nas coordenadas 
        var str = '';
        var retangulos = sprite.retangulosColisao();
        for (var i in retangulos) {
            str += 'x:' + retangulos[i].x + ',y:' + retangulos[i].y + ',l:' + retangulos[i].largura + ',a:' + retangulos[i].altura + '\n';
        }
        return str;
    },

    testarColisao: function(sprite1, sprite2) {
        var rets1 = sprite1.retangulosColisao();
        var rets2 = sprite2.retangulosColisao();

        colisoes: // Label para sair dos dois loops aninhados 
        for (var i in rets1) {
            for (var j in rets2) {
                if (this.retangulosColidem(rets1[i], rets2[j])) {
                    // Notificar os sprites (interface) 
                    sprite1.colidiuCom(sprite2);
                    sprite2.colidiuCom(sprite1);

                    // Tratador geral de colisão (Cap. 5) 
                    if (this.aoColidir) this.aoColidir(sprite1, sprite2);

                    break colisoes; 
                }
            }
        }
    },

    retangulosColidem: function(ret1, ret2) {
        // Fórmula de intersecção de retângulos (Cap. 5) 
        return (ret1.x + ret1.largura) > ret2.x &&
               ret1.x < (ret2.x + ret2.largura) &&
               (ret1.y + ret1.altura) > ret2.y &&
               ret1.y < (ret2.y + ret2.altura);
    }
};