function Ovni(context, imagem) {
    this.context = context;
    this.imagem = imagem;
    this.x = 0;
    this.y = 0;
    this.velocidade = 0;
}
Ovni.prototype = {
    atualizar: function(){
        this.y += this.velocidade;
    },
    desenhar: function(){
        var ctx = this.context;
        var img = this.imagem;
        ctx.drawImage(img, this.x, this.y, img.width, img.height);
               
        ctx.save();
        ctx.strokeStyle = 'yellow'; 
        var rets = this.retangulosColisao();
        for (var i in rets) {
        var r = rets[i];
        ctx.strokeRect(r.x, r.y, r.largura, r.altura);
    }
        ctx.restore();
    },

    retangulosColisao: function() {
    var rets = [];

    // retangulo de colisão
    rets.push({
        x: this.x,
        y: this.y,
        largura: this.imagem.width,
        altura: this.imagem.height
    });
    return rets;
    },
    colidiuCom: function() {
    alert('PÁ!');
    }
}