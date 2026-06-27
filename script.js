/* ============================================================
   SCRIPT.JS - Portfólio Luiz Rogério
   ============================================================ */


/* ============================================================
   1. SELEÇÃO DOS ELEMENTOS DO DOM 
   ============================================================ */
const botaoMenu  = document.querySelector("#btn-menu");    /* botão hamburguer  */
const menuNav    = document.querySelector("#menu-nav");    /* lista de links    */
const botaoTema  = document.querySelector("#btn-tema");    /* botão tema claro/escuro */
const corpo      = document.querySelector("body");         /* body da página    */

/* Todos os links do menu */
const linksMenu  = document.querySelectorAll("#menu-nav a");


/* ============================================================
   2. MENU MOBILE (HAMBURGUER) 
   ============================================================ */

/* Abre/fecha o menu ao clicar no botão */
botaoMenu.addEventListener("click", function() {

    menuNav.classList.toggle("aberto");
});

/* Fecha o menu ao clicar em qualquer link */
for (let i = 0; i < linksMenu.length; i++) {    
    linksMenu[i].addEventListener("click", function() {  
        menuNav.classList.remove("aberto");
    });
}


/* ============================================================
   3. TEMA CLARO / ESCURO com localStorage 
   NOTA: a classe "ativo" no link do menu é marcada
    diretamente no HTML de cada página 
   ============================================================ */

/* Verifica tema salvo anteriormente */
const temaSalvo = localStorage.getItem("tema");   

/* Aplica o tema salvo ao carregar a página  */
if (temaSalvo === "escuro") {           
    corpo.classList.add("tema-escuro");
    botaoTema.innerHTML = "&#9728;&#65039;";   /* ícone de sol: indica modo escuro ativo */
} else {
    botaoTema.innerHTML = "&#127769;";   /* ícone de lua: indica modo claro ativo  */
}

/* Alterna tema ao clicar no botão */
botaoTema.addEventListener("click", function() {
    corpo.classList.toggle("tema-escuro");

    /* Verifica qual tema ficou ativo e salva no localStorage */
    if (corpo.classList.contains("tema-escuro")) {
        botaoTema.innerHTML = "&#9728;&#65039;";
        localStorage.setItem("tema", "escuro");    
        } else {
        botaoTema.innerHTML = "&#127769;";
        localStorage.setItem("tema", "claro");
    }
});

/* ============================================================
   4. VALIDAÇÃO DO FORMULÁRIO DE CONTATO 
   Executada apenas na página contato.html
   ============================================================ */

/* Verifica se o formulário existe na página antes de executar  */
const formulario = document.querySelector("#form-contato");

if (formulario) {

    /* Seleciona os campos do formulário  */
    const campoNome     = document.querySelector("#nome");
    const campoEmail    = document.querySelector("#email");
    const campoMensagem = document.querySelector("#mensagem");

    /* Seleciona os spans de erro */
    const erroNome      = document.querySelector("#erro-nome");
    const erroEmail     = document.querySelector("#erro-email");
    const erroMensagem  = document.querySelector("#erro-mensagem");

    /* Mensagem de sucesso exibida após envio válido */
    const mensagemSucesso = document.querySelector("#msg-sucesso");

    /* Botão de envio (type="button" — não recarrega a página) */
    const botaoEnviar   = document.querySelector("#btn-enviar");

    /* --- Função auxiliar: limpa o erro de um campo --- */
    function limparErro(campo, spanErro) {     
        campo.classList.remove("invalido");
        spanErro.textContent = "";             
    }

    /* --- Função auxiliar: exibe erro em um campo --- */
    function exibirErro(campo, spanErro, texto) {
        campo.classList.add("invalido");
        spanErro.textContent = texto;
    }

    /* --- Evento de clique no botão Enviar ---
       O botão é type="button", então NÃO faz submit nem recarrega a página */
    botaoEnviar.addEventListener("click", function() {

        /* Obtém valores dos campos */
        const valorNome     = campoNome.value;
        const valorEmail    = campoEmail.value;
        const valorMensagem = campoMensagem.value;

        /* Variável de controle da validação */
        let formularioValido = true;

        /* Limpa todos os erros antes de revalidar */
        limparErro(campoNome, erroNome);
        limparErro(campoEmail, erroEmail);
        limparErro(campoMensagem, erroMensagem);

        /* --- Valida o campo Nome --- */
        if (valorNome === "") {                        
            exibirErro(campoNome, erroNome, "Por favor, informe seu nome.");
            formularioValido = false;
        } else if (valorNome.length < 3) {          
            exibirErro(campoNome, erroNome, "O nome deve ter pelo menos 3 caracteres.");
            formularioValido = false;
        }

        /* --- Valida o campo E-mail com split() ---*/
        const partesArroba = valorEmail.split("@");         
        const temArroba    = (partesArroba.length === 2
                              && partesArroba[0] !== ""
                              && partesArroba[1] !== "");     
        const temPonto     = (temArroba && partesArroba[1].split(".").length >= 2);

        if (valorEmail === "") {
            exibirErro(campoEmail, erroEmail, "Por favor, informe seu e-mail.");
            formularioValido = false;
        } else if (!temArroba || !temPonto) {              
            exibirErro(campoEmail, erroEmail, "E-mail inválido. Ex: usuario@dominio.com");
            formularioValido = false;
        }

        /* --- Valida o campo Mensagem --- */
        if (valorMensagem === "") {
            exibirErro(campoMensagem, erroMensagem, "Por favor, escreva sua mensagem.");
            formularioValido = false;
        } else if (valorMensagem.length < 10) {              
            exibirErro(campoMensagem, erroMensagem, "A mensagem deve ter pelo menos 10 caracteres.");
            formularioValido = false;
        }

        /* --- Processa o envio se tudo válido --- */
        if (formularioValido) {

            /* Limpa os campos após "envio"  */
            campoNome.value     = "";
            campoEmail.value    = "";
            campoMensagem.value = "";

            /* Exibe mensagem de sucesso com template string  */
            mensagemSucesso.innerHTML = `✔ Mensagem enviada com sucesso! Em breve entraremos em contato.`;
            mensagemSucesso.classList.add("ativo");

            /* Oculta a mensagem após 5 segundos  */
            setTimeout(function() {
                mensagemSucesso.classList.remove("ativo");
            }, 5000);
        }

    }); /* fim botaoEnviar.addEventListener */

} /* fim if (formulario) */


/* ============================================================
   5. INICIALIZAÇÃO 
   ============================================================ */
window.onload = function() {
    console.log("Portfólio Luiz Rogério — página carregada com sucesso!");
};
