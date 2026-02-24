console.log("funcionando");

const title = document.getElementById("titulo");

title.textContent = "Texto alterado via JS";

const teste = document.getElementById("paragrafo");

teste.textContent = "Alterando valor pelo JS";

// const fraseTentativa = `Testando JavaScript primeiro fizemos ${title.textContent} depois tentamos ${teste.textContent}`;

// console.log(fraseTentativa);

teste.className = "text-blue";

teste.style.color = "pink";
teste.style.backgroundColor = "red";

const btn = document.getElementById("btn");

btn.style.color = "white";
btn.style.backgroundColor = "green";
btn.style.padding = "1rem";
btn.style.border = "none";
btn.style.borderRadius = "0.7rem";
btn.style.marginTop = "20px";

const btn2 = document.getElementById("btn2");

btn2.className = "botao";

// eventos
btn.onclick = function () {
  console.log("clicando no botao");
};
btn2.onclick = function () {
  console.log("clicando no outro botao");
};

const atv = document.getElementById("atv");
const atv2 = document.getElementById("atv2");
const atv3 = document.getElementById("atv3");
const atv4 = document.getElementById("atv4");

atv.textContent = "1";
atv2.textContent = "2";

const soma = atv + atv2;

console.log(soma);

atv.onclick = function () {
  console.log(atv.textContent);
};
atv2.onclick = function () {
  console.log(atv2.textContent);
};
atv3.onclick = function () {
  console.log(atv3.textContent);
};
atv4.onclick = function () {
  console.log(atv4.textContent);
};
