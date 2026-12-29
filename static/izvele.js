// Pārlūkprogrammā parādām izvēļu priekšskatījumu; Python tās saglabā.
const telaForma = document.querySelector("#tela-forma");
const priekšskatijums = document.querySelector("#tela-priekskatijums");
if (telaForma && priekšskatijums) {
  telaForma.querySelectorAll("[data-tela-izvele]").forEach((lauks) => {
    lauks.addEventListener("change", () => {
      priekšskatijums.setAttribute("data-" + lauks.dataset.telaIzvele, lauks.value);
    });
  });
}

const somasForma = document.querySelector("#somas-forma");
if (somasForma) {
  const prieksmeti = [...somasForma.querySelectorAll("input[type=checkbox]")];
  const poga = document.getElementById("somas-talāk");
  function atjaunotSomu() {
    const skaits = prieksmeti.filter(p => p.checked).length;
    document.getElementById("somas-skaits").textContent = skaits;
    prieksmeti.forEach(p => { p.disabled = skaits >= 3 && !p.checked; });
    poga.disabled = skaits !== 3;
  }
  prieksmeti.forEach(p => p.addEventListener("change", atjaunotSomu));
  atjaunotSomu();
}
