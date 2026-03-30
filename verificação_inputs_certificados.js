let valorEmail = document.getElementById("valueEmail");
let valorNomeCurso = document.getElementById("valueNomeCurso");

// ERROS
let show_erroEmail = document.querySelector("#erroEmail");
let show_erroNomeCurso = document.querySelector("#erroNomeCurso");

//Verificação de E-mail
valorEmail.addEventListener("input", () => {
    if (valorEmail.value.trim() === "") {
        show_erroEmail.textContent = `Não é permitido espaço`;
        show_erroEmail.style.cssText = `
            display: flex;
        `;
        valorEmail.style.cssText = `
            box-shadow: 0 0 8px .5px red;
        `
    }
    else if(!(valorEmail.value.trim().includes("@gmail.com"))) {
        show_erroEmail.textContent = `
                Este e-mail não contém @gamil.com
        `;
        show_erroEmail.style.cssText = `
            display: flex;
        `;
        valorEmail.style.cssText = `
            box-shadow: 0 0 8px .5px red;
        `
    }
    else {
        show_erroEmail.textContent = ``;
        show_erroEmail.style.cssText = `
            display: none;
        `;
        valorEmail.style.cssText = ``
    }
});

//Verififcação do nome do curso
valorNomeCurso.addEventListener("input", () => {
    if (valorNomeCurso.value.trim() === "") {
        show_erroNomeCurso.innerHTML = `Não é permitido espaço <br>Nome do curso inválido`;
        show_erroNomeCurso.style.cssText = `
            display: flex;
        `;
        valorNomeCurso.style.cssText = `
            box-shadow: 0 0 8px .5px red;
        `;
    }
    else if(valorNomeCurso.value.trim() === valorNomeCurso.value.trim().toLowerCase()) {
        show_erroNomeCurso.textContent = `
                Comece com a letra maiuscula
        `;
        show_erroNomeCurso.style.cssText = `
            display: flex;
        `;
        valorNomeCurso.style.cssText = `
            box-shadow: 0 0 8px .5px red;
        `;
    }
    else {
        show_erroNomeCurso.textContent = ``;
        show_erroNomeCurso.style.cssText = `
            display: none;
        `;
        valorNomeCurso.style.cssText = ``;
    }
});

//Aviso de certificado
function aviso_certificado () {
    setTimeout(function () {
        let drop_shadow_aviso_cerificado = document.querySelector(".drop-shadow").style.cssText = `display: none;`
    }, 2000);
    let drop_shadow_aviso_cerificado = document.querySelector(".drop-shadow").style.cssText = `display: flex;`
};

