let listaCompras = []; //Váriavel onde entra a lista de compras

function adicionar() {   //Adiciona compras a lista
    let input = document.getElementById("compra");
    let texto = input.value.trim();

    if (texto !== "") {
        let novaCompra = {
            descricao: texto,
            comprado: false
        };
        listaCompras.push(novaCompra);
        input.value = "";
        mostrar();
    }
}

function marcarComprado(indice) {   //Marca como comprado
    listaCompras[indice].comprado = !listaCompras[indice].comprado;
    mostrar();
}

function remover(indice) {   //Remove da lista
    listaCompras.splice(indice, 1);
    mostrar();
}

function mostrar() {   //Mostra os itens listados
    let lista = document.getElementById("saida");
    lista.innerHTML = "";

    listaCompras.forEach((compra, indice) => {
        let item = document.createElement("li");
        item.className = compra.comprado ? "comprado" : "";
        item.innerHTML = `
          <span>${compra.descricao}<span>
          <div class = "actions">
            <button class="done" onclick="marcarComprado(${indice})">
              <i class = "fa ${compra.comprado ? 'fa-rotate-left' : 'fa-check'}"></i>
            </button>
            <button class="remove" onclick="remover(${indice})">
              <i class = "fa fa-trash"></i>
            </button>
          </div>
        `;
        lista.appendChild(item);
    });
}