const btnMenu = document.querySelector(".openSideBar");
const sidebar = document.querySelector("#menu-sidebar");

btnMenu.addEventListener("click",
    function(){
        sidebar.classList.toggle("aberto");
    }
);

// ▫ ▪ ▫ TELA DE CARREGAMENTO ▫ ▪ ▫ 
const carregando = document.querySelector(".loading");

window.addEventListener("load", function(){setTimeout(function(){carregando.classList.add("escondendoLoading")}, 1000)});

ferramentasSidBar.addEventListener("click", function(){
    carregando.classList.remove("escondendoLoading");

    setTimeout(function(){
    carregando.classList.add("escondendoLoading")}, 3000)});
