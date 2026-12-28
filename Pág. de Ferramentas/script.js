/* G E R A D O R  de  Q R C O D E, usando QRCODE.js*/
const link = document.querySelector(".link");
const btn = document.querySelector("#btn-geradorQRCode");
const gerado = document.querySelector(".oQRCodeGerado");
btn.addEventListener("click", function(){
    const linkTrabalhado = link.value;
    gerado.innerHTML = "";
    const geradoQR = document.querySelector("#oQRCodeEstaFuncionaodo");
    new QRCode(gerado,{text: linkTrabalhado});
    if(linkTrabalhado !== ""){
        geradoQR.innerHTML=`Seu QR CODE foi gerado!`;
        geradoQR.style.color="#00ffaa";
    }
    else{
        geradoQR.style.color="white";
        document.querySelector("#oQRCodeEstaFuncionaodo").innerHTML=`Digite um Link!`;
    };
});
