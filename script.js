function adicionarLembrete() {
    let titulo = document.getElementById("inputLembrete").value;
    let data = document.getElementById("dataLembrete").value;
    
    if (!titulo || !data) return alert("Preencha todos os campos!");

    let lista = JSON.parse(localStorage.getItem("lembretes")) || [];
    lista.push({ titulo, data, concluido: false });
    
    localStorage.setItem("lembretes", JSON.stringify(lista));
    document.getElementById("inputLembrete").value = "";
    carregarLembretes();
}

function carregarLembretes() {
    let lista = JSON.parse(localStorage.getItem("lembretes")) || [];
    let ul = document.getElementById("listaLembretes");
    ul.innerHTML = "";

    lista.forEach((item, index) => {
        let li = document.createElement("li");
        // Formata a data para ficar mais legível
        let dataFormatada = new Date(item.data).toLocaleString('pt-PT');
        
        li.innerHTML = `
            <div>
                <strong>${item.titulo}</strong><br>
                <small>${dataFormatada}</small>
            </div>
            <button class="delBtn" onclick="removerLembrete(${index})">X</button>
        `;
        ul.appendChild(li);
    });
}

function removerLembrete(index) {
    let lista = JSON.parse(localStorage.getItem("lembretes"));
    lista.splice(index, 1);
    localStorage.setItem("lembretes", JSON.stringify(lista));
    carregarLembretes();
}

// Chame carregarLembretes() no início do script para preencher a lista
carregarLembretes();