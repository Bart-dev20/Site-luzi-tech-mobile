// Area do menu
let btn_menu = document.querySelector(".container-logo-menu");
let open_menu = document.querySelector(".dropShadow");
let corpo_menu = document.querySelector(".container-menu");
console.log(open_menu)

btn_menu.addEventListener("click", function () {
    open_menu.style.cssText = "display: flex;";
});

document.addEventListener("click", function (event) {
    const clicouDentroMenu = corpo_menu.contains(event.target);
    const clicouNoPopUp = btn_menu.contains(event.target);
    
    if (!clicouDentroMenu && !clicouNoPopUp) {
        open_menu.style.cssText = "display: none;";
    }
});

// Area scroll
function btn_scroll () {
    // window.scroll(X,Y)
    window.scroll({
        top: 680,
        left: 0,
        behavior: "smooth"
    });
}