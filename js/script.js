
document.addEventListener("DOMContentLoaded", () => {

    "use strict";


    /* =========================================
       BIBLIOTECA DIGITAL EDITORA ATALAIA

       15 DIVISÕES EDITORIAIS
       190 TÍTULOS

       Somente os títulos fornecidos.
       Nenhuma publicação anterior incluída.
    ========================================= */


    /* =========================================
       1. COLEÇÕES EDITORIAIS
    ========================================= */

    const colecao = [

        {
            id: "biblioteca-biblica",
            titulo: "BIBLIOTECA BÍBLICA",
            descricao: "Estudos das Escrituras, introduções, panoramas e comentários bíblicos.",
            cor: "#713448",
            obras: [
                "Introdução ao Antigo Testamento",
                "Introdução ao Novo Testamento",
                "Panorama Bíblico",
                "Hermenêutica Bíblica",
                "Exegese das Escrituras",
                "Atlas Bíblico",
                "Geografia Bíblica",
                "Arqueologia Bíblica",
                "Cronologia Bíblica",
                "Dicionário Bíblico"
            ]
        },

        {
            id: "biblioteca-teologica",
            titulo: "BIBLIOTECA TEOLÓGICA",
            descricao: "Estudos aprofundados das principais doutrinas da fé cristã.",
            cor: "#244b78",
            obras: [
                "Teologia Sistemática",
                "Teologia Própria",
                "Cristologia",
                "Pneumatologia",
                "Angelologia",
                "Antropologia Bíblica",
                "Hamartiologia",
                "Soteriologia",
                "Eclesiologia",
                "Escatologia",
                "Bibliologia",
                "Teologia Bíblica",
                "Teologia Histórica"
            ]
        },

        {
            id: "fundamentos-da-fe",
            titulo: "FUNDAMENTOS DA FÉ CRISTÃ",
            descricao: "Formação doutrinária para novos convertidos, discípulos e estudantes da Bíblia.",
            cor: "#326345",
            obras: [
                "O Plano da Salvação",
                "O Novo Nascimento",
                "A Fé Salvadora",
                "O Arrependimento",
                "A Justificação pela Fé",
                "A Regeneração",
                "O Batismo nas Águas",
                "O Batismo com o Espírito Santo",
                "A Santa Ceia",
                "A Santificação",
                "A Perseverança Cristã",
                "A Segurança da Salvação",
                "A Vida de Discipulado"
            ]
        },

        {
            id: "biblioteca-devocional",
            titulo: "BIBLIOTECA DEVOCIONAL",
            descricao: "Obras para meditação, oração, comunhão e crescimento espiritual.",
            cor: "#765238",
            obras: [
                "O Lugar Secreto",
                "A Vida de Oração",
                "O Poder da Palavra",
                "A Intimidade com Deus",
                "A Disciplina Espiritual",
                "Aprendendo a Ouvir a Voz de Deus",
                "A Presença de Deus",
                "O Valor da Adoração",
                "A Vida no Altar",
                "A Dependência de Deus",
                "A Comunhão com o Pai",
                "Meditações para a Vida Cristã"
            ]
        },

        {
            id: "biblioteca-espirito-santo",
            titulo: "BIBLIOTECA DO ESPÍRITO SANTO",
            descricao: "Estudos sobre a pessoa, a natureza, a atuação e a obra do Espírito Santo.",
            cor: "#563879",
            obras: [
                "A Pessoa do Espírito Santo",
                "A Divindade do Espírito Santo",
                "O Espírito Santo no Antigo Testamento",
                "O Espírito Santo no Novo Testamento",
                "O Batismo com o Espírito Santo",
                "A Plenitude do Espírito",
                "Os Dons Espirituais",
                "O Fruto do Espírito",
                "A Unção do Espírito Santo",
                "A Igreja e o Espírito Santo",
                "O Espírito Santo na Igreja Primitiva",
                "A Obra do Espírito na Salvação"
            ]
        },

        {
            id: "historia-da-igreja",
            titulo: "HISTÓRIA DA IGREJA",
            descricao: "História do cristianismo, movimentos, perseguições e personagens históricos.",
            cor: "#303236",
            obras: [
                "A Igreja Apostólica",
                "A Igreja dos Primeiros Séculos",
                "Os Pais da Igreja",
                "Os Apologistas Cristãos",
                "Os Grandes Concílios",
                "A Formação do Cânon Bíblico",
                "A Igreja Medieval",
                "A Reforma Protestante",
                "A Contrarreforma",
                "O Protestantismo Histórico",
                "A História do Pentecostalismo",
                "A Igreja Contemporânea",
                "A História do Cristianismo no Brasil"
            ]
        },

        {
            id: "apologetica-crista",
            titulo: "APOLOGÉTICA CRISTÃ",
            descricao: "Defesa racional, histórica, filosófica e bíblica da fé cristã.",
            cor: "#987326",
            obras: [
                "A Defesa da Fé",
                "A Existência de Deus",
                "A Confiabilidade das Escrituras",
                "A Ressurreição de Cristo",
                "A Historicidade de Jesus",
                "Fé e Ciência",
                "O Cristianismo e as Religiões",
                "O Problema do Mal",
                "A Evidência da Criação",
                "A Defesa da Divindade de Cristo",
                "A Bíblia e a Arqueologia",
                "Respondendo às Objeções da Fé"
            ]
        },

        {
            id: "biblioteca-ministerial",
            titulo: "BIBLIOTECA MINISTERIAL",
            descricao: "Preparação de obreiros, pastores, professores, líderes e ministros.",
            cor: "#702d43",
            obras: [
                "O Ministério Pastoral",
                "A Chamada Ministerial",
                "O Caráter do Obreiro",
                "A Pregação Expositiva",
                "A Hermenêutica para Pregadores",
                "A Liderança Cristã",
                "O Ministério de Ensino",
                "A Ética Ministerial",
                "A Formação de Obreiros",
                "O Ministério de Evangelista",
                "O Ministério de Intercessão",
                "A Administração Eclesiástica",
                "A Responsabilidade do Ministro"
            ]
        },

        {
            id: "batalha-espiritual",
            titulo: "BATALHA ESPIRITUAL",
            descricao: "Estudos bíblicos sobre vigilância, resistência, autoridade de Cristo e vida espiritual.",
            cor: "#205765",
            obras: [
                "A Batalha Espiritual",
                "A Armadura de Deus",
                "O Discernimento Espiritual",
                "Resistindo ao Mal",
                "A Autoridade de Cristo",
                "Vigilância e Oração",
                "As Tentações de Jesus",
                "A Resistência ao Pecado",
                "O Mundo Espiritual",
                "A Vitória em Cristo",
                "A Estratégia do Inimigo",
                "A Guerra da Mente"
            ]
        },

        {
            id: "familia-vida-crista",
            titulo: "FAMÍLIA E VIDA CRISTÃ",
            descricao: "Orientações bíblicas para o casamento, a família e a vida cotidiana.",
            cor: "#a69a78",
            obras: [
                "O Casamento Segundo as Escrituras",
                "A Família no Altar",
                "A Educação dos Filhos",
                "O Lar Cristão",
                "A Vida em Santidade",
                "O Cristão e a Sociedade",
                "A Mordomia Cristã",
                "O Perdão nas Relações",
                "A Vida Cristã no Cotidiano",
                "O Testemunho do Cristão",
                "A Família e a Fé",
                "Relacionamentos à Luz da Bíblia"
            ]
        },

        {
            id: "evangelismo-missoes",
            titulo: "EVANGELISMO E MISSÕES",
            descricao: "Evangelização, discipulado, missões transculturais e expansão do Reino de Deus.",
            cor: "#245b3b",
            obras: [
                "A Grande Comissão",
                "O Evangelho de Cristo",
                "O Chamado Missionário",
                "Evangelismo Pessoal",
                "Fazendo Discípulos",
                "A Igreja e as Nações",
                "Missões Transculturais",
                "A Evangelização Urbana",
                "O Poder do Testemunho",
                "O Discipulado Cristão",
                "A Igreja Missionária",
                "A Responsabilidade de Anunciar"
            ]
        },

        {
            id: "escatologia-biblica",
            titulo: "ESCATOLOGIA BÍBLICA",
            descricao: "Estudos sobre profecias, acontecimentos futuros, a volta de Cristo e a consumação de todas as coisas.",
            cor: "#1d355d",
            obras: [
                "Os Sinais dos Tempos",
                "A Volta de Cristo",
                "O Dia do Senhor",
                "A Grande Tribulação",
                "O Anticristo",
                "O Arrebatamento da Igreja",
                "As Setenta Semanas de Daniel",
                "O Sermão Profético",
                "O Livro de Apocalipse",
                "A Ressurreição dos Mortos",
                "O Tribunal de Cristo",
                "O Milênio",
                "O Juízo Final",
                "Novos Céus e Nova Terra",
                "A Esperança da Igreja"
            ]
        },

        {
            id: "personagens-biblicos",
            titulo: "PERSONAGENS BÍBLICOS",
            descricao: "Biografias, trajetórias e estudos sobre homens e mulheres das Escrituras.",
            cor: "#92552f",
            obras: [
                "Adão e a Origem da Humanidade",
                "Noé e o Dilúvio",
                "Abraão, o Pai da Fé",
                "Isaque e Jacó",
                "José do Egito",
                "Moisés e o Chamado",
                "Josué e a Conquista",
                "Débora e as Mulheres de Fé",
                "Davi, o Homem Segundo o Coração de Deus",
                "Elias, o Profeta do Fogo",
                "Daniel e a Fidelidade",
                "João Batista",
                "Pedro, o Apóstolo Restaurado",
                "Paulo, o Apóstolo das Nações",
                "Maria Madalena"
            ]
        },

        {
            id: "poesia-sabedoria-biblica",
            titulo: "POESIA E SABEDORIA BÍBLICA",
            descricao: "Estudos dos livros poéticos e sapienciais das Escrituras.",
            cor: "#702b30",
            obras: [
                "O Livro de Jó",
                "A Sabedoria dos Salmos",
                "A Sabedoria de Provérbios",
                "Eclesiastes e o Sentido da Vida",
                "Cantares de Salomão",
                "A Poesia Hebraica",
                "Os Salmos Messiânicos",
                "Os Salmos de Lamento",
                "Os Salmos de Louvor",
                "A Sabedoria de Deus"
            ]
        },

        {
            id: "classicos-cristaos",
            titulo: "BIBLIOTECA DE CLÁSSICOS CRISTÃOS",
            descricao: "Obras históricas, traduções, reedições e estudos de autores cristãos de diferentes épocas.",
            cor: "#947b43",
            obras: [
                "Didaquê",
                "Primeira Epístola de Clemente",
                "Epístola de Inácio aos Efésios",
                "Epístola de Inácio aos Magnésios",
                "Epístola de Inácio aos Tralianos",
                "Epístola de Inácio aos Romanos",
                "Epístola de Inácio aos Filadélfios",
                "Epístola de Inácio a Policarpo",
                "Martírio de Policarpo",
                "Epístola a Diogneto",
                "Confissões — Agostinho",
                "A Cidade de Deus — Agostinho",
                "Imitação de Cristo — Tomás de Kempis",
                "O Peregrino — John Bunyan",
                "A Prática da Presença de Deus — Irmão Lawrence",
                "O Conhecimento do Santo — A. W. Tozer"
            ]
        }

    ];


    /* =========================================
       2. CAMINHOS DOS ARQUIVOS

       Capas:
       images/capas/

       Flipbooks:
       flipbooks/

       Os arquivos são cadastrados individualmente
       na função cadastrarPublicacao().
    ========================================= */

    const pastaCapas = "images/capas/";
    const pastaFlipbooks = "flipbooks/";


    /* =========================================
       3. CADASTRO DE PUBLICAÇÕES

       Inicialmente vazio.

       Não incluir publicações antigas.
       Não criar links fictícios.
    ========================================= */


const publicacoes = {};

// CADASTRAMENTO AUTOMÁTICO DOS 190 LIVROS
colecao.forEach((grupo) => {

    grupo.obras.forEach((titulo) => {

        publicacoes[titulo] = {
            subtitulo: grupo.titulo,

            descricao:
                "Esta obra integra a " +
                grupo.titulo +
                " da Biblioteca Digital Editora Atalaia. " +
                "Publicação em preparação editorial.",

            capa: "",
            flipbook: ""
        };

    });

});


// PUBLICAÇÃO JÁ DISPONÍVEL
publicacoes["Introdução ao Antigo Testamento"] = {

    subtitulo:
        "Origem, formação, história, estrutura e mensagem das Escrituras Hebraicas",

    descricao:
        "Volume 001 da Biblioteca Bíblica. " +
        "Editora Atalaia — Proclamando a Verdade. Formando Discípulos.",

    capa:
        "images/capas/introducao-ao-antigo-testamento.png",

    flipbook:
        "flipbooks/introducao-ao-antigo-testamento.html"

};

// PUBLICAÇÃO 002 — INTRODUÇÃO AO NOVO TESTAMENTO
publicacoes["Introdução ao Novo Testamento"] = {

    subtitulo:
        "Origem, contexto histórico, formação, estrutura e mensagem dos escritos apostólicos",

    descricao:
        "Volume 002 da Biblioteca Bíblica. " +
        "Editora Atalaia — Proclamando a Verdade. Formando Discípulos.",

    capa:
        "images/capas/introducao-ao-novo-testamento.png",

    flipbook:
        "flipbooks/introducao-ao-novo-testamento.html"

};

// PUBLICAÇÃO 003 — PANORAMA BÍBLICO
publicacoes["Panorama Bíblico"] = {

    subtitulo:
        "Uma visão geral da história, da mensagem e da unidade das Escrituras",

    descricao:
        "Volume 003 da Biblioteca Bíblica. " +
        "Editora Atalaia — Proclamando a Verdade. Formando Discípulos.",

    capa:
        "images/capas/panorama-biblico.png",

    flipbook:
        "flipbooks/panorama-biblico.html"

};

// PUBLICAÇÃO 004 — HERMENEUTICA BÍBLICA
publicacoes["Hermenêutica Bíblica"] = {
    subtitulo:
        "Princípios, métodos e práticas responsáveis de interpretação das Escrituras",

    descricao:
        "Volume 004 da Biblioteca Bíblica. " +
        "Editora Atalaia — Proclamando a Verdade. Formando Discípulos.",

    capa: "",

    flipbook:
        "flipbooks/hermeneutica-biblica.html"
};

// PUBLICAÇÃO 005 — EXEGESE DAS ESCRITURAS
publicacoes["Exegese das Escrituras"] = {
    subtitulo:
        "Investigação textual, contexto, linguagem e interpretação responsável",

    descricao:
        "Volume 005 da Biblioteca Bíblica. " +
        "Editora Atalaia — Proclamando a Verdade. Formando Discípulos.",

    capa: "",

    flipbook:
        "flipbooks/exegese-das-escrituras.html"
};

// PUBLICAÇÃO 006 — ATLAS BÍBLICO
publicacoes["Atlas Bíblico"] = {
    subtitulo:
        "Mapas, territórios, cidades, rotas e cenários históricos das Escrituras",

    descricao:
        "Volume 006 da Biblioteca Bíblica. " +
        "Editora Atalaia — Proclamando a Verdade. Formando Discípulos.",

    capa: "",

    flipbook:
        "flipbooks/atlas-biblico.html"
};


    /*
       EXEMPLO PARA CADASTRAR UMA OBRA:

       publicacoes["O Plano da Salvação"] = {
           subtitulo: "Fundamentos da Fé Cristã",
           descricao: "Descrição da publicação.",
           capa: "images/capas/plano-da-salvacao.png",
           flipbook: "flipbooks/plano-da-salvacao.html"
       };

    */


    /* =========================================
       4. FUNÇÕES AUXILIARES
    ========================================= */

    function gerarCodigo(numero) {

        return "ATA-" + String(numero).padStart(3, "0");

    }


    function gerarSlug(texto) {

        return texto
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-zA-Z0-9]+/g, "_")
            .replace(/^_+|_+$/g, "")
            .toLowerCase();

    }


    function obterPublicacao(titulo, departamento) {

        const cadastro = publicacoes[titulo] || {};

        return {

            titulo: titulo,

            subtitulo:
                cadastro.subtitulo || departamento,

            descricao:
                cadastro.descricao ||
                "Esta obra integra a " +
                departamento +
                ", coleção da Biblioteca Digital Editora Atalaia. " +
                "A publicação está em preparação editorial.",

            capa:
                cadastro.capa || "",

            flipbook:
                cadastro.flipbook || ""

        };

    }


    /* =========================================
       5. ELEMENTOS PRINCIPAIS
    ========================================= */

    const container = document.getElementById(
        "prateleirasBiblioteca"
    );

    const popup = document.getElementById("popupLivro");

    const fechar = document.getElementById("fecharPopup");

    const capa = document.getElementById("livroCapa");

    const titulo = document.getElementById("livroTitulo");

    const subtitulo = document.getElementById("livroSubtitulo");

    const descricao = document.getElementById("livroDescricao");

    const flipbook = document.getElementById("livroFlipbook");

    const avisoPreparacao = document.getElementById(
        "avisoPreparacao"
    );

    const anoAtual = document.getElementById("anoAtual");


    if (!container || !popup || !fechar) {

        console.error(
            "Não foi possível localizar os elementos principais da biblioteca."
        );

        return;

    }


    /* =========================================
       6. GERAR AS PRATELEIRAS
    ========================================= */

    let numeroObra = 1;

    let totalObras = 0;


    colecao.forEach((grupo, indice) => {

        const departamento = document.createElement("section");

        departamento.className = "departamento";

        departamento.id = "departamento-" +
            String(indice + 1).padStart(2, "0");

        departamento.dataset.colecao = grupo.id;


        /* TÍTULO DO DEPARTAMENTO */

        const tituloSecao = document.createElement("h2");

        tituloSecao.textContent =
            String(indice + 1).padStart(2, "0") +
            ". " +
            grupo.titulo;


        /* PRATELEIRA */

        const prateleira = document.createElement("div");

        prateleira.className = "obras-grade";


        /* LIVROS DA DIVISÃO */

        grupo.obras.forEach((nomeObra) => {

            const codigo = gerarCodigo(numeroObra);

            const livro = document.createElement("button");

            livro.type = "button";

            livro.className = "obra-card";

            livro.dataset.codigo = codigo;

            livro.dataset.titulo = nomeObra;

            livro.dataset.departamento = grupo.titulo;

            livro.dataset.colecao = grupo.id;

            livro.style.setProperty(
                "--cor-livro",
                grupo.cor
            );


            /* NÚMERO DO LIVRO */

            const numero = document.createElement("span");

            numero.className = "obra-numero";

            numero.textContent = String(numeroObra).padStart(3, "0");


            /* TÍTULO NA LOMBADA */

            const lombada = document.createElement("span");

            lombada.className = "obra-lombada";

            lombada.textContent = nomeObra;


            /* MONTAGEM DO LIVRO */

            livro.appendChild(numero);

            livro.appendChild(lombada);

            prateleira.appendChild(livro);


            numeroObra++;

            totalObras++;

        });


        /* MONTAGEM DO DEPARTAMENTO */

        departamento.appendChild(tituloSecao);

        departamento.appendChild(prateleira);

        container.appendChild(departamento);

    });


    /* =========================================
       7. ABRIR POPUP DO LIVRO
    ========================================= */

    let elementoAnterior = null;


    function abrirLivro(livro) {

        elementoAnterior = document.activeElement;

        const nomeObra = livro.dataset.titulo;

        const nomeDepartamento = livro.dataset.departamento;

        const dados = obterPublicacao(
            nomeObra,
            nomeDepartamento
        );


        /* TÍTULO */

        titulo.textContent = dados.titulo;


        /* SUBTÍTULO */

        subtitulo.textContent = dados.subtitulo;


        /* DESCRIÇÃO */

        descricao.textContent = dados.descricao;


        /* CAPA */

        const areaCapa = capa.closest(".popup-capa-area");

        if (dados.capa) {

            capa.src = dados.capa;

            capa.alt = "Capa de " + dados.titulo;

            capa.style.display = "block";

            if (areaCapa) {
                areaCapa.style.display = "flex";
            }

        } else {

            capa.removeAttribute("src");

            capa.alt = "";

            capa.style.display = "none";

            if (areaCapa) {
                areaCapa.style.display = "none";
            }

        }


        /* FLIPBOOK */

        if (dados.flipbook) {

            flipbook.href = dados.flipbook;

            flipbook.hidden = false;

            avisoPreparacao.hidden = true;

        } else {

            flipbook.removeAttribute("href");

            flipbook.hidden = true;

            avisoPreparacao.hidden = false;

        }


        /* ABRIR JANELA */

        popup.classList.add("ativo");

        popup.setAttribute("aria-hidden", "false");

        document.body.classList.add("popup-aberto");

        fechar.focus();

    }


    /* =========================================
       8. FECHAR POPUP
    ========================================= */

    function fecharPopup() {

        popup.classList.remove("ativo");

        popup.setAttribute("aria-hidden", "true");

        document.body.classList.remove("popup-aberto");

        if (elementoAnterior) {

            elementoAnterior.focus();

        }

    }


    /* =========================================
       9. EVENTOS DOS LIVROS
    ========================================= */

    container.addEventListener("click", (evento) => {

        const livro = evento.target.closest(".obra-card");

        if (!livro) return;

        abrirLivro(livro);

    });


    /* BOTÃO FECHAR */

    fechar.addEventListener("click", fecharPopup);


    /* FECHAR AO CLICAR FORA */

    popup.addEventListener("click", (evento) => {

        if (evento.target === popup) {

            fecharPopup();

        }

    });


    /* FECHAR COM ESC */

    document.addEventListener("keydown", (evento) => {

        if (
            evento.key === "Escape" &&
            popup.classList.contains("ativo")
        ) {

            fecharPopup();

        }

    });


    /* =========================================
       10. ERRO DE CARREGAMENTO DA CAPA
    ========================================= */

    capa.addEventListener("error", () => {

        capa.style.display = "none";

        const areaCapa = capa.closest(".popup-capa-area");

        if (areaCapa) {

            areaCapa.style.display = "none";

        }

    });


    /* =========================================
       11. ANO DO RODAPÉ
    ========================================= */

    if (anoAtual) {

        anoAtual.textContent = new Date().getFullYear();

    }


    /* =========================================
       12. CONFERÊNCIA DO CATÁLOGO
    ========================================= */

    const totalDepartamentos = colecao.length;

    const totalCadastradas = Object.values(publicacoes)
    .filter(publicacao => publicacao.flipbook)
    .length;

    console.log("======================================");

    console.log("BIBLIOTECA DIGITAL EDITORA ATALAIA");

    console.log("Departamentos:", totalDepartamentos);

    console.log("Obras catalogadas:", totalObras);

    console.log("Publicações com arquivos cadastrados:", totalCadastradas);

    console.log("======================================");


});
