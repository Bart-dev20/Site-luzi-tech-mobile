//Area de aviso de cursos
let btn_open_aviso_cursos = document.querySelectorAll("#open_aviso_cursos");
let corpo_aviso_cursos = document.querySelector(".drop-aviso-curso");

btn_open_aviso_cursos.forEach(function (all_btn_aviso_cursos) {
    all_btn_aviso_cursos.addEventListener("click", function () {
        setTimeout(function () {
        corpo_aviso_cursos.style.cssText = ` display: none;`
    }, 2000);
        corpo_aviso_cursos.style.cssText = ` display: flex;`
    });
});

// document.addEventListener("click", function (event) {
//     const clicouDentroMenu = corpo_aviso_cursos.contains(event.target);
//     const clicouNoPopUp = btn_open_aviso_cursos.contains(event.target);
    
//     if (!clicouDentroMenu && !clicouNoPopUp) {
//         open_drop_aviso_cursos.style.cssText = "display: none;";
//     }
//});