var  titulopagina = document.getElementById('titulo-pagina');
titulopagina.textContent = "Souza Nutrição";

var pacientes = document.querySelectorAll(".paciente")
console.log (pacientes);

for (var contador = 0; contador <= 4; contador++) {
  var tdPeso = pacientes[contador].querySelector(".info-peso");
  var peso = tdPeso.textContent;
  console.log(peso);

  var tdAltura = pacientes[contador].querySelector(".info-altura");
  var altura = tdAltura.textContent;
  console.log(altura);

  var tdGordura = pacientes[contador].querySelector(".info-gordura");
  var gordura = tdGordura.textContent;
  console.log(gordura);

  var tdImc = pacientes[contador].querySelector(".info-imc");
  var imc = tdImc.textContent;
  console.log(imc);

  var pesoEhValido = true;
  var alturaEhValida = true;

  if (peso <0) {
    tdPeso.textContent = "Peso inválido";
  }

  if (altura <0) {
    tdAltura.textContent = "Altura inválida";
  }
}

function calculaImc(peso, altura) {
  var imc = 0;

 imc = peso / (altura * altura);

  return imc.toFixed(2);
}

//var nome = document.getElementById('nome');
//nome.textContent = "Joana";

//var peso = document.getElementById('peso');
//peso.textContent = "65";

//var  altura = document.getElementB  'yId('altura');
//altura.textContent = "1.67";

//var gordura = document.getElementById('gordura');
//gordura.textContent = "30";

//var imc = document.getElementById('imc');
//imc.textContent = "65";