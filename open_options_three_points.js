let drop_three_points = document.querySelector(".drop-options");
let btn_three_points = document.querySelector(".container-btn-opcoes");

btn_three_points.addEventListener("click", function () {
    if (drop_three_points.classList.contains("ativo")) {
        drop_three_points.style.cssText = `display: none;`
    }
    else {
        drop_three_points.style.cssText = `display: flex;`
    }
});

drop_three_points.addEventListener("click", function () {
    drop_three_points.style.cssText = `display: none;`
});

// Verificação de E-mail
let valorEmail = document.getElementById("valueEmail");
let show_erro_email = document.querySelector("#erroEmail");

valorEmail.addEventListener("input", function () {
    if (valorEmail.value.trim() === "") {
        show_erro_email.textContent = `Não é permitido espaço`;
        show_erro_email.style.cssText = `
            display: flex;
        `;
        valorEmail.style.cssText = `
            box-shadow: 0 0 8px .5px red;
        `
    }
    else if(!(valorEmail.value.trim().includes("@gmail.com"))) {
        show_erro_email.textContent = `
                Este e-mail não contém @gamil.com
        `;
        show_erro_email.style.cssText = `
            display: flex;
        `;
        valorEmail.style.cssText = `
            box-shadow: 0 0 8px .5px red;
        `
    }
    else {
        show_erro_email.textContent = ``;
        show_erro_email.style.cssText = `
            display: none;
        `;
        valorEmail.style.cssText = ``
    }
});