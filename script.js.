// ANO AUTOMÁTICO NO RODAPÉ
const ano = document.getElementById("ano");
if (ano) {
    ano.textContent = new Date().getFullYear();
}

// MENU PARA CELULAR
const menuBotao = document.getElementById("menu-botao");
const menu = document.getElementById("menu");

if (menuBotao && menu) {
    menuBotao.addEventListener("click", () => {
        menu.classList.toggle("aberto");
    });

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menu.classList.remove("aberto");
        });
    });
}

// AVISOS
const avisos = [
    {
        categoria: "COMUNICADO",
        titulo: "Bem-vindo ao Mural Escolar",
        descricao: "Este espaço será utilizado para divulgar informações importantes da comunidade escolar.",
        autor: "Equipe do Mural Escolar"
    }
];

const listaAvisos = document.getElementById("lista-avisos");
const pesquisa = document.getElementById("pesquisa-avisos");

function mostrarAvisos(filtro = "") {
    if (!listaAvisos) return;

    const encontrados = avisos.filter((aviso) => {
        const texto = (
            aviso.titulo + " " +
            aviso.descricao + " " +
            aviso.categoria
        ).toLowerCase();

        return texto.includes(filtro.toLowerCase());
    });

    listaAvisos.innerHTML = "";

    if (encontrados.length === 0) {
        listaAvisos.innerHTML = '<p class="sem-avisos">Nenhum aviso encontrado.</p>';
        return;
    }

    encontrados.forEach((aviso) => {
        const artigo = document.createElement("article");
        artigo.className = "aviso";

        const categoria = document.createElement("span");
        categoria.className = "categoria";
        categoria.textContent = aviso.categoria;

        const titulo = document.createElement("h3");
        titulo.textContent = aviso.titulo;

        const descricao = document.createElement("p");
        descricao.textContent = aviso.descricao;

        const autor = document.createElement("small");
        autor.textContent = aviso.autor;

        artigo.append(categoria, titulo, descricao, autor);
        listaAvisos.appendChild(artigo);
    });
}

if (pesquisa) {
    pesquisa.addEventListener("input", () => {
        mostrarAvisos(pesquisa.value);
    });
}

mostrarAvisos();
