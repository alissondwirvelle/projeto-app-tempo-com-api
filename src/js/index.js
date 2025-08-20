// coloque aqui a sua chave de api
const chaveDaApi = "7045426fe3a3472abd8151624242711";

const botaoDeBusca = document.querySelector(".btn-busca");

botaoDeBusca.addEventListener("click", async () => {
  const cidade = document.getElementById("input-busca").value;

  if (!cidade) return;

  const dados = await buscarDadosDaCidade(cidade);

  if (dados) preencherDadosNaTela(dados, cidade);
});

async function buscarDadosDaCidade(cidade) {
  const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${chaveDaApi}&q=${cidade}&aqi=no&lang=pt`;

  const resposta = await fetch(apiUrl);

  if (resposta.status !== 200) return;

  const dados = resposta.json();

  return dados;
}

function preencherDadosNaTela(dados, cidade) {
  const temperatura = dados.current.temp_c;
  const condicao = dados.current.condition.text;
  const humidade = dados.current.humidity;
  const velocidadeDoVento = dados.current.wind_kph;
  const iconeCondicao = dados.current.condition.icon;

  document.getElementById("cidade").textContent = cidade;

  document.getElementById("temperatura").textContent = `${temperatura} ºC`;

  document.getElementById("condicao").textContent = condicao;

  document.getElementById("humidade").textContent = `${humidade}%`;

  document.getElementById(
    "velocidade-do-vento"
  ).textContent = `${velocidadeDoVento} km/h`;

  document.getElementById("icone-condicao").setAttribute("src", iconeCondicao);
}



































// const chaveDaApi = "7045426fe3a3472abd8151624242711";

// const botaoDeBusca = document.querySelector(".btn-busca");

// botaoDeBusca.addEventListener("click", async () => {
//     const cidade = document.getElementById("input-busca").value;

//     const dados = await buscarDadosDaCidade(cidade);

//     console.log(dados);
// });

// async function buscarDadosDaCidade(cidade) {
//     const apiUrl = `https://apiweatherapi.com/v1/current.json?key=${chaveDaApi}&q=${cidade}&aqi=no&lang=pt`;

//     const resposta = await fetch(apiUrl);

//     const dados = resposta.json();

//     return dados;
// }