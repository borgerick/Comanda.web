// Arrays para armazenar dados
let produtos = [];
let mesas = [];
let pedidos = [];
let usuarios = [];

// Índices para edição
let editandoProduto = -1;
let editandoMesa = -1;
let editandoPedido = -1;
let editandoUsuario = -1;

// Mostrar login no início
mostrarTela("tela-login");

// Funções de navegação
function mostrarTela(id) {
    const telas = document.querySelectorAll(".tela");
    telas.forEach(tela => tela.style.display = "none");
    document.getElementById(id).style.display = "flex";
}

function logout() {
    mostrarTela("tela-login");
}

// Login simples
function login() {
    const usuario = document.getElementById("login-usuario").value;
    const senha = document.getElementById("login-senha").value;
    if(usuario && senha) mostrarTela("tela-menu");
    else alert("Preencha usuário e senha!");
}

// --- PRODUTOS ---
function salvarProduto() {
    const nome = document.getElementById("produto-nome").value;
    const preco = document.getElementById("produto-preco").value;

    if(!nome || !preco) { alert("Preencha todos os campos!"); return; }

    if(editandoProduto >= 0) {
        produtos[editandoProduto] = {nome, preco};
        editandoProduto = -1;
    } else {
        produtos.push({nome, preco});
    }

    document.getElementById("produto-nome").value = "";
    document.getElementById("produto-preco").value = "";
    mostrarProdutos();
}

function mostrarProdutos() {
    const tbody = document.querySelector("#tabela-produtos tbody");
    tbody.innerHTML = "";
    produtos.forEach((p, i) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${p.nome}</td>
            <td>${p.preco}</td>
            <td>
                <button class="acao" onclick="editarProduto(${i})">Editar</button>
                <button class="acao" onclick="excluirProduto(${i})">Excluir</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function editarProduto(i) {
    document.getElementById("produto-nome").value = produtos[i].nome;
    document.getElementById("produto-preco").value = produtos[i].preco;
    editandoProduto = i;
}

function excluirProduto(i) {
    produtos.splice(i, 1);
    mostrarProdutos();
}

// --- MESAS ---
function salvarMesa() {
    const numero = document.getElementById("mesa-numero").value;
    if(!numero) { alert("Preencha o número da mesa!"); return; }

    if(editandoMesa >= 0) {
        mesas[editandoMesa] = {numero};
        editandoMesa = -1;
    } else {
        mesas.push({numero});
    }

    document.getElementById("mesa-numero").value = "";
    mostrarMesas();
}

function mostrarMesas() {
    const tbody = document.querySelector("#tabela-mesas tbody");
    tbody.innerHTML = "";
    mesas.forEach((m, i) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${m.numero}</td>
            <td>
                <button class="acao" onclick="editarMesa(${i})">Editar</button>
                <button class="acao" onclick="excluirMesa(${i})">Excluir</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function editarMesa(i) {
    document.getElementById("mesa-numero").value = mesas[i].numero;
    editandoMesa = i;
}

function excluirMesa(i) {
    mesas.splice(i, 1);
    mostrarMesas();
}

// --- PEDIDOS ---
function salvarPedido() {
    const desc = document.getElementById("pedido-desc").value;
    if(!desc) { alert("Preencha a descrição!"); return; }

    if(editandoPedido >= 0) {
        pedidos[editandoPedido] = {desc};
        editandoPedido = -1;
    } else {
        pedidos.push({desc});
    }

    document.getElementById("pedido-desc").value = "";
    mostrarPedidos();
}

function mostrarPedidos() {
    const tbody = document.querySelector("#tabela-pedidos tbody");
    tbody.innerHTML = "";
    pedidos.forEach((p, i) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${p.desc}</td>
            <td>
                <button class="acao" onclick="editarPedido(${i})">Editar</button>
                <button class="acao" onclick="excluirPedido(${i})">Excluir</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function editarPedido(i) {
    document.getElementById("pedido-desc").value = pedidos[i].desc;
    editandoPedido = i;
}

function excluirPedido(i) {
    pedidos.splice(i, 1);
    mostrarPedidos();
}

// --- USUÁRIOS ---
function salvarUsuario() {
    const nome = document.getElementById("usuario-nome").value;
    const senha = document.getElementById("usuario-senha").value;
    if(!nome || !senha) { alert("Preencha todos os campos!"); return; }

    if(editandoUsuario >= 0) {
        usuarios[editandoUsuario] = {nome, senha};
        editandoUsuario = -1;
    } else {
        usuarios.push({nome, senha});
    }

    document.getElementById("usuario-nome").value = "";
    document.getElementById("usuario-senha").value = "";
    mostrarUsuarios();
}

function mostrarUsuarios() {
    const tbody = document.querySelector("#tabela-usuarios tbody");
    tbody.innerHTML = "";
    usuarios.forEach((u, i) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${u.nome}</td>
            <td>${u.senha}</td>
            <td>
                <button class="acao" onclick="editarUsuario(${i})">Editar</button>
                <button class="acao" onclick="excluirUsuario(${i})">Excluir</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function editarUsuario(i) {
    document.getElementById("usuario-nome").value = usuarios[i].nome;
    document.getElementById("usuario-senha").value = usuarios[i].senha;
    editandoUsuario = i;
}

function excluirUsuario(i) {
    usuarios.splice(i, 1);
    mostrarUsuarios();
}
