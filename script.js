let Alvos = [];

document.getElementById("btnRegistrar").addEventListener("click", cadastrarAlvo);

function cadastrarAlvo() {
    let nome = document.getElementById("nomeAlvo").value;
    let recompensa = document.getElementById("valorBounty").value;
    let nivelPerigo = document.getElementById("perigo").value;

    if (nome === "" || recompensa === "" || nivelPerigo === "") {
        alert("Xerife, preencha todos os campos!");
        return;
    }

    let valor = Number(recompensa);
    let perigo = Number(nivelPerigo);

    if (perigo < 0 || perigo > 10) {
        alert("O perigo deve ser entre 0 e 10!");
        return;
    }

    // Define o status inicial
    let situacao = perigo >= 7 ? "ALTO RISCO 🧨" : "RISCO BAIXO 🔫";

    let novoAlvo = {
        nome: nome,
        recompensa: valor.toFixed(2),
        perigo: perigo,
        situacao: situacao,
        capturado: false // Todo alvo começa solto
    };

    Alvos.push(novoAlvo);
    limparCampos();
    exibirListas();
}

function exibirListas() {
    let containerProcurados = document.getElementById("listaAlvos");
    let containerCapturados = document.getElementById("listaCapturados");

    //Quem está solto e quem está preso
    let procurados = Alvos.filter(a => a.capturado === false);
    let capturados = Alvos.filter(a => a.capturado === true);

    // Gera HTML dos Procurados (Com botões de ação)
    containerProcurados.innerHTML = procurados.map(a => {
        let i = Alvos.indexOf(a); // Acha a posição no array
        return `
            <div class="cartaz-oeste">
                <strong>${a.nome}</strong> | $${a.recompensa} | ${a.situacao}
                <div class="acoes">
                    <button onclick="marcarComoCapturado(${i})">✔️ CAPTURAR</button>
                    <button onclick="prepararEdicao(${i})">✏️ EDITAR</button>
                    <button onclick="removerAlvo(${i})">❌ APAGAR</button>
                </div>
            </div>`;
    }).join("");


    containerCapturados.innerHTML = capturados.map(a => 
        `<div class="cartaz-capturado">
            <strike>${a.nome}</strike> | RECOMPENSA PAGA: $${a.recompensa} | ⚖️ JUSTIÇA FEITA
        </div>`
    ).join("");
}

function marcarComoCapturado(index) {
    Alvos[index].capturado = true;
    exibirListas();
}

function removerAlvo(index) {
    if (confirm("Deseja deletar este registro permanentemente?")) {
        Alvos.splice(index, 1);
        exibirListas();
    }
}

function prepararEdicao(index) {
    let alvo = Alvos[index];
    
    // Volta os dados para os inputs para o usuário mudar
    document.getElementById("nomeAlvo").value = alvo.nome;
    document.getElementById("valorBounty").value = alvo.recompensa;
    document.getElementById("perigo").value = alvo.perigo;

    // Remove o antigo para não ficar duplicado ao salvar de novo
    Alvos.splice(index, 1);
    exibirListas();
}

function limparCampos() {
    document.getElementById("nomeAlvo").value = "";
    document.getElementById("valorBounty").value = "";
    document.getElementById("perigo").value = "";
}