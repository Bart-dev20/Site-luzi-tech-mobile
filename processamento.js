// Processamento
let btn_inscricao = document.querySelectorAll("#btn_inscricao");
let processing = document.querySelector(".container-processing");

btn_inscricao.forEach( (btn) => {
    btn.addEventListener("click", function () {
        setTimeout(() => {
            location.href = "./login_cursos.html";
        }, 3000);
        processing.style.cssText = "display: flex;";
    });
});
