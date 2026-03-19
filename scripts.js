// Pega os elementos do DOM
const inputQuantidade = document.getElementById("numeros");
const inputMin = document.getElementById("min");
const inputMax = document.getElementById("max");
const naoRepetir = document.getElementById("no-repeat");

const sectionSorteio = document.querySelector(".sorteio");
const sectionResultado = document.querySelector(".result");
const ordemResultado = sectionResultado.querySelector(".ordem-resultado");
const numerosResultado = sectionResultado.querySelector(".numero-resultado");

// Botões
const btnSortear = sectionSorteio.querySelector(".sortear");
const btnSortearNovamente = sectionResultado.querySelector(".sortear");

// Definindo número maximo de escolhas
inputQuantidade.addEventListener("input", () => {
  let valor = inputQuantidade.value;

  // limita a 1 dígito
  if (valor.length > 2) {
    valor = valor.slice(0, 2);
  }

  // limita entre 1 e 5
  if (valor !== "") {
    valor = Math.min(99, Math.max(1, Number(valor)));
  }

  if (inputQuantidade.value === "") {
    alert("Digite um número entre 1 e 99");
    min.value = 2; // valor padrão
  }

  inputQuantidade.value = valor;
});

// Valor mínimo
inputMin.addEventListener("input", () => {

  let valor = inputMin.value

  if (valor.length > 3) {
    valor = valor.slice(0, 3)
  }

  if (valor !== "") {
    valor = Math.min(999, Math.max(1, Number(valor)));
  }

  if (inputMin.value === "") {
    alert("Digite um número entre 1 e 99");
    inputMin.value = 1; // valor padrão
  }

  inputMin.value = valor
})

// Valor máximo
inputMax.addEventListener("input", () => {
  let valor = inputMax.value

  if (valor.length > 3) {
    valor = valor.slice(0, 3);
  }

  // limita entre 2 e 999
  if (valor !== "") {
    valor = Math.min(999, Math.max(1, Number(valor)));
  }

  if (inputMax.value === "") {
    alert("Digite um número entre 2 e 999");
    inputMax.value = 100; // valor padrão
  }

  inputMax.value = valor
})

// Função que sorteia sem repetir
function sortearSemRepetir(quantidade, min, max) {
  if (quantidade > (max - min + 1)) {
    alert("Não é possível sortear sem repetir!");
    return [];
  }

  // Cria array com todos os números do intervalo
  let numeros = [];
  for (let i = min; i <= max; i++) {
    numeros.push(i);
  }

  // Embaralha os números
  numeros.sort(() => Math.random() - 0.5);

  // Retorna a quantidade desejada
  return numeros.slice(0, quantidade);
}

// Função principal de sorteio
function sortear() {
  const quantidade = Number(inputQuantidade.value);
  const min = Number(inputMin.value);
  const max = Number(inputMax.value);

  // Validações
  if (min >= max) {
    alert("O mínimo deve ser menor que o máximo!");
    return;
  }

  if (naoRepetir.checked && quantidade > (max - min + 1)) {
    alert("Não é possível sortear sem repetir!");
    return;
  }

  let resultados = [];

  if (naoRepetir.checked) {
    resultados = sortearSemRepetir(quantidade, min, max);
  } else {
    // Com repetição
    for (let i = 0; i < quantidade; i++) {
      resultados.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
  }

  // Atualiza a tela de resultado
  sectionSorteio.classList.add("display-none"); // esconde a seção de sorteio
  sectionResultado.classList.remove("display-none"); // mostra resultado
  ordemResultado.textContent = `Resultado do sorteio (${quantidade} números)`;
  numerosResultado.textContent = resultados.join(" ");
}

// Função para sortear novamente (reseta a tela)
function sortearNovamente() {
  sectionResultado.classList.add("display-none"); // esconde resultado
  sectionSorteio.classList.remove("display-none"); // mostra inputs novamente
}

// Liga os botões
btnSortear.addEventListener("click", (e) => {
  e.preventDefault();
  sortear();
});

btnSortearNovamente.addEventListener("click", (e) => {
  e.preventDefault();
  sortearNovamente();
});


  




