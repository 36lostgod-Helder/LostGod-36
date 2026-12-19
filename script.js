const btnMenu = document.querySelector(".openSideBar");
const sidebar = document.querySelector("#menu-sidebar");

btnMenu.addEventListener("click",
    function(){
        sidebar.classList.toggle("aberto");
    }
)