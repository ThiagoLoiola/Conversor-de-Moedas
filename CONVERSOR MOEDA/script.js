const convertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".Euro-currency");

function convertValues() {
  const inputcurrency = document.querySelector(".input-money").value;
  const valueConvert = document.querySelector(".currency-value-convert"); // Valor em Real
  const valueReceived = document.querySelector(".currency-value"); // Outra moedas

  
  const dolarToday = 5.44;
  const euroToday = 6.35;
  const libraToday = 7.34;

  if (currencySelect.value == "Dolar") {
    // se o select estiver no valor de dolar entre aqui 
    valueReceived.innerHTML = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(inputcurrency / dolarToday);
  }

  if (currencySelect.value == "Euro") { 
    // se estiver no valor de euro entre aqui
    valueReceived.innerHTML = new Intl.NumberFormat("de-De", {
      style: "currency",
      currency: "EUR",
    }).format(inputcurrency / euroToday);
  }

  if (currencySelect.value == "Libra") { 
    // se estiver no valor de euro entre aqui
    valueReceived.innerHTML = new Intl.NumberFormat("gb-GB", {
      style: "currency",
      currency: "GBP",
    }).format(inputcurrency / libraToday);
  }

  valueConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(inputcurrency);
}

function changeCurrency() {
  const currencyName = document.getElementById("currency-name")
  const currencyImage = document.querySelector(".img-dolar")

  if (currencySelect.value == "Dolar") {
    currencyName.innerHTML = "Dolar americano"
    currencyImage.src = "./assets/Dolar.png"
  }

  if (currencySelect.value == "Euro") {
    currencyName.innerHTML = "Euro"
    currencyImage.src = "./assets/Euro.png"
  }
  

  if (currencySelect.value == "Libra") {
    currencyName.innerHTML = "Libra"
    currencyImage.src = "./assets/libra.png"
  }
  convertValues()
}

currencySelect.addEventListener("change",changeCurrency )
convertButton.addEventListener("click", convertValues);
