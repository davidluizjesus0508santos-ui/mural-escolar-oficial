
import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getFirestore,
    collection,
    getDocs,
    query,
    where
} from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// CONFIGURAÇÃO DO FIREBASE
const firebaseConfig = {
    apiKey: "AIzaSyBe70DeHBd2OawVVk4xVQgjQql3FZSc4xY",
    authDomain: "mural-escolar-oficial.firebaseapp.com",
    projectId: "mural-escolar-oficial",
    storageBucket: "mural-escolar-oficial.firebasestorage.app",
    messagingSenderId: "706068384737",
    appId: "1:706068384737:web:d5736bf4d89a3c1e09e0a0",
    measurementId: "G-5V2L9FCN0M"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ANO AUTOMÁTICO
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

    menu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("aberto");
        });
    });
}

// AVISOS
const listaAvisos = document.getElementById("lista-avisos");
const pesquisa = document.getElementById("pesquisa-avisos");

let avisos = [];

function mostrarAvisos(filtro = "") {
    if (!listaAvisos) return;

    listaAvisos.replaceChildren();

    const encontrados = avisos.filter(aviso => {
        const texto = [
            aviso.titulo,
            aviso.descricao,
            aviso.categoria
        ].join(" ").toLowerCase();

        return texto.includes(filtro.toLowerCase());
    });

    if (encontrados.length === 0) {
        const mensagem = document.createElement("p");
        mensagem.className = "sem-avisos";
        mensagem.textContent = "Nenhum aviso encontrado.";
        listaAvisos.appendChild(mensagem);
        return;
    }

    encontrados.forEach(aviso => {
        const artigo = document.createElement("article");
        artigo.className = "aviso";

        const categoria = document.createElement("span");
        categoria.className = "categoria";
        categoria.textContent = aviso.categoria || "COMUNICADO";

        const titulo = document.createElement("h3");
        titulo.textContent = aviso.titulo || "Sem título";

        const descricao = document.createElement("p");
        descricao.textContent = aviso.descricao || "";

        const data = document.createElement("small");

        if (aviso.dataEvento) {
            const partes = aviso.dataEvento.split("-");

            if (partes.length === 3) {
                data.textContent =
                    `Data: ${partes[2]}/${partes[1]}/${partes[0]}`;
            }
        }

        artigo.append(categoria, titulo, descricao, data);

        if (aviso.urgente) {
            const urgente = document.createElement("strong");
            urgente.textContent = "AVISO IMPORTANTE";
            artigo.prepend(urgente);
        }

        listaAvisos.appendChild(artigo);
    });
}

// CARREGAR AVISOS DO FIREBASE
async function carregarAvisos() {
    if (!listaAvisos) return;

    listaAvisos.textContent = "Carregando avisos...";

    try {
        const consulta = query(
            collection(db, "avisos"),
            where("publicado", "==", true)
        );

        const resultado = await getDocs(consulta);

        avisos = resultado.docs.map(documento => ({
            id: documento.id,
            ...documento.data()
        }));

        mostrarAvisos(pesquisa ? pesquisa.value : "");

    } catch (erro) {
        console.error("Erro ao carregar avisos:", erro);

        listaAvisos.textContent =
            "Não foi possível carregar os comunicados.";
    }
}

// PESQUISA
if (pesquisa) {
    pesquisa.addEventListener("input", () => {
        mostrarAvisos(pesquisa.value);
    });
}

// INICIAR
carregarAvisos();
