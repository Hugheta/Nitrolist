let input = document.getElementById("carInput");
let addBtn = document.getElementById("addBtn");
let carList = document.getElementById("carList");
let carCount = document.getElementById("carCount");
let darkModeBtn = document.getElementById("darkMode");
let clearAllBtn = document.getElementById("clearAll");

let count = 0;

function atualizarContador() {
    carCount.innerText = count;
}

addBtn.addEventListener("click", function() {
    if (input.value === "") {
        alert("Digite algo na lista!");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = input.value;
    span.classList.add("texto-item");

    span.addEventListener("click", function() {
        li.classList.toggle("feito");
    });

    let divBtns = document.createElement("div");
    divBtns.classList.add("btns-item");

    let btnFeito = document.createElement("button");
    btnFeito.innerText = "Feito";
    btnFeito.classList.add("btn-feito");

    btnFeito.addEventListener("click", function() {
        li.classList.toggle("feito");
    });

    let btnRemover = document.createElement("button");
    btnRemover.innerText = "Remover";
    btnRemover.classList.add("btn-remover");

    btnRemover.addEventListener("click", function() {
        li.remove();
        count--;
        atualizarContador();
    });

    divBtns.appendChild(btnFeito);
    divBtns.appendChild(btnRemover);

    li.appendChild(span);
    li.appendChild(divBtns);

    carList.appendChild(li);

    count++;
    atualizarContador();

    input.value = "";
});

input.addEventListener("keypress", function(evento) {
    if (evento.key === "Enter") {
        addBtn.click();
    }
});

darkModeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");
});

clearAllBtn.addEventListener("click", function() {
    carList.innerHTML = "";
    count = 0;
    atualizarContador();
});
