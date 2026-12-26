/* G E R A D O R  de  Q R C O D E, usando QRCODE.js*/
const link = document.querySelector(".link");/*Coleto o LINK!*/
const btn = document.querySelector("#btn-geradorQRCode");/*Ativo o link!*/
const gerado = document.querySelector(".oQRCodeGerado");/*Exponho o resultado!*/
btn.addEventListener("click", function(){/* Um evento para o CLICAR do usuario! */
    const linkTrabalhado = link.value;/* Aqui pego o link e guardo o valor!*/
    gerado.innerHTML = "";/* Usar o innerHTML ajuda a apagar o qr code gerado anteriormente!*/
    new QRCode(gerado,{
        text: linkTrabalhado,
        width: 200,
        height: 200,
        colorDark: "#01172e",
        colorLight: "#ffffff"});/*transformação e exibição!*/
    if(linkTrabalhado !== ""){
        document.querySelector("#oQRCodeEstaFuncionaodo").innerHTML=`Seu QR CODE foi gerado!`
    }
    else{
        document.querySelector("#oQRCodeEstaFuncionaodo").innerHTML=`Digite o Link Novamente!`;
    };
});