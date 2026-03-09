
function gerarLink(){

var numero = document.getElementById("numero").value;
var mensagem = document.getElementById("mensagem").value;

var texto = encodeURIComponent(mensagem);

var link = "https://wa.me/55" + numero + "?text=" + texto;

document.getElementById("resultado").innerHTML =
"<a target='_blank' href='"+link+"'>Abrir conversa no WhatsApp</a>";

}
