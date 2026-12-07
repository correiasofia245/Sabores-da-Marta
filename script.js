// IMPORTANTE: troque pelo número da Marta, com código do país e DDD.
// Exemplo de formato: 5511999999999 (55 + DDD + número, sem espaços).
const telefoneWhatsApp = "5511999999999";

let carrinho = [];

const botoesAdicionar = document.querySelectorAll(".add-btn");
const itensCarrinho = document.getElementById("itensCarrinho");
const valorTotal = document.getElementById("valorTotal");
const quantidadeItens = document.getElementById("quantidadeItens");

// Adiciona o produto ao carrinho.
botoesAdicionar.forEach(function(botao) {
    botao.addEventListener("click", function() {
        const nome = botao.getAttribute("data-nome");
        const preco = Number(botao.getAttribute("data-preco"));

        const produtoExistente = carrinho.find(function(item) {
            return item.nome === nome;
        });

        if (produtoExistente) {
            produtoExistente.quantidade++;
        } else {
            carrinho.push({ nome: nome, preco: preco, quantidade: 1 });
        }

        atualizarCarrinho();
    });
});

// Atualiza a lista e o valor total.
function atualizarCarrinho() {
    itensCarrinho.innerHTML = "";
    let total = 0;
    let quantidade = 0;

    if (carrinho.length === 0) {
        itensCarrinho.textContent = "Seu pedido está vazio. Adicione algum produto do cardápio!";
    }

    carrinho.forEach(function(item, indice) {
        total += item.preco * item.quantidade;
        quantidade += item.quantidade;

        const linha = document.createElement("div");
        linha.className = "cart-line";

        const nome = document.createElement("span");
        nome.textContent = item.quantidade + "x " + item.nome;

        const ladoDireito = document.createElement("span");
        ladoDireito.textContent = (item.preco * item.quantidade).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

        const remover = document.createElement("button");
        remover.textContent = "×";
        remover.setAttribute("aria-label", "Remover item");
        remover.addEventListener("click", function() {
            carrinho.splice(indice, 1);
            atualizarCarrinho();
        });

        ladoDireito.appendChild(remover);
        linha.appendChild(nome);
        linha.appendChild(ladoDireito);
        itensCarrinho.appendChild(linha);
    });

    valorTotal.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
    quantidadeItens.textContent = quantidade + (quantidade === 1 ? " item" : " itens");
}

// Limpa todos os itens.
document.getElementById("limparPedido").addEventListener("click", function() {
    carrinho = [];
    atualizarCarrinho();
});

// Gera a mensagem e abre o WhatsApp.
document.getElementById("enviarPedido").addEventListener("click", function() {
    if (carrinho.length === 0) {
        alert("Adicione pelo menos um produto ao pedido.");
        return;
    }

    let mensagem = "Olá, Marta! Gostaria de fazer uma pré-encomenda:%0A";
    let total = 0;

    carrinho.forEach(function(item) {
        mensagem += "%0A" + item.quantidade + "x " + item.nome;
        total += item.preco * item.quantidade;
    });

    mensagem += "%0A%0ATotal estimado: " + total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
    mensagem += "%0A%0APoderia confirmar a disponibilidade?";

    window.open("https://wa.me/" + telefoneWhatsApp + "?text=" + mensagem, "_blank");
});

// Filtro de categorias.
const botoesFiltro = document.querySelectorAll(".filter-btn");
const produtos = document.querySelectorAll(".produto");

botoesFiltro.forEach(function(botao) {
    botao.addEventListener("click", function() {
        botoesFiltro.forEach(function(item) {
            item.classList.remove("active");
        });

        botao.classList.add("active");
        const filtro = botao.getAttribute("data-filtro");

        produtos.forEach(function(produto) {
            if (filtro === "todos" || produto.getAttribute("data-categoria") === filtro) {
                produto.style.display = "";
            } else {
                produto.style.display = "none";
            }
        });
    });
});

// Botão de tema claro/escuro.
document.getElementById("temaBtn").addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        this.textContent = "☀";
    } else {
        this.textContent = "☾";
    }
});

// Calculadora de festa: 10 salgados e 5 doces por convidado.
document.getElementById("calcularFesta").addEventListener("click", function() {
    const convidados = Number(document.getElementById("convidados").value);
    const resultado = document.getElementById("resultadoFesta");

    if (convidados <= 0 || !Number.isInteger(convidados)) {
        resultado.textContent = "Digite um número inteiro de convidados maior que zero.";
        return;
    }

    const salgados = convidados * 10;
    const doces = convidados * 5;

    resultado.innerHTML = "Para " + convidados + " convidados, sugerimos:<br><strong>" +
        salgados + " salgados</strong> e <strong>" + doces + " doces</strong>.";
});

// Configura o botão flutuante com o mesmo número.
document.getElementById("whatsappFlutuante").href =
    "https://wa.me/" + telefoneWhatsApp + "?text=" + encodeURIComponent("Olá! Gostaria de conhecer o cardápio.");

