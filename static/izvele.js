// Pārlūkprogramma zīmē un pārslēdz garderobi. Python pārbauda un saglabā izvēles.
document.querySelectorAll(".lelle").forEach((lelle) => {
  window.zimetTelu(lelle.querySelector("canvas"), lelle.dataset);
});

const telaForma = document.querySelector("#tela-forma");
const priekšskatijums = document.querySelector("#tela-priekskatijums");
if (telaForma && priekšskatijums) {
  const paraugi = [...telaForma.querySelectorAll("[data-prieksmets]")];
  const cilnes = [...telaForma.querySelectorAll("[data-cilne]")];
  const grupas = [...telaForma.querySelectorAll("[data-garderoba]")];
  const aksesuari = [...telaForma.querySelectorAll('input[name="aksesuars"]')];
  const bezAksesuariem = aksesuari.find(a => a.value === "nav");
  const piederumi = aksesuari.filter(a => a.value !== "nav");
  let aktiva = "tels";
  const atseviskaGarderobe = [...telaForma.querySelectorAll("[data-telam]")];
  const saglabatasIzveles = {
    meitene: {frizura:"gari", apgerbs:"dzemperis"},
    zens: {frizura:"isi", apgerbs:"hudijs"}
  };
  let aktivaisTels = priekšskatijums.dataset.dzimums;
  saglabatasIzveles[aktivaisTels] = {
    frizura:priekšskatijums.dataset.frizura, apgerbs:priekšskatijums.dataset.apgerbs
  };
  function mainitGarderobi(dzimums) {
    // Atceramies katra tēla izvēli; iesniedzami ir tikai aktīvā tēla lauki.
    atseviskaGarderobe.forEach(g => {
      g.hidden = g.dataset.telam !== dzimums;
      g.disabled = g.hidden;
    });
    atseviskaGarderobe.filter(g => !g.disabled).forEach(g => {
      const lauki = [...g.querySelectorAll('input[type="radio"]')];
      const izvele = lauki.find(l => l.value === saglabatasIzveles[dzimums][l.name]) || lauki[0];
      izvele.checked = true;
    });
    aktivaisTels = dzimums;
  }
  function atjaunotTelu() {
    telaForma.querySelectorAll('input[type="radio"][data-tela-izvele]:checked:enabled').forEach((lauks) => {
      priekšskatijums.dataset[lauks.dataset.telaIzvele] = lauks.value;
    });
    const izveletie = piederumi.filter(a => a.checked);
    bezAksesuariem.checked = izveletie.length === 0;
    piederumi.forEach(a => { a.disabled = izveletie.length >= 3 && !a.checked; });
    priekšskatijums.dataset.aksesuars = izveletie.map(a => a.value).join(",");
    document.getElementById("aksesuari-skaits").textContent = izveletie.length + " / 3";
    window.zimetTelu(priekšskatijums.querySelector("canvas"), priekšskatijums.dataset);
    paraugi.forEach((paraugs) => {
      if (paraugs.closest("[data-telam]")?.hidden) return;
      const t = {...priekšskatijums.dataset, [paraugs.dataset.prieksmets]: paraugs.dataset.vertiba};
      window.zimetTelu(paraugs, t, paraugs.dataset.prieksmets);
    });
  }
  function paraditGarderobi(id) {
    aktiva = id;
    cilnes.forEach(p => p.setAttribute("aria-pressed", String(p.dataset.cilne === aktiva)));
    grupas.forEach(g => { g.hidden = g.dataset.garderoba !== aktiva; });
  }
  telaForma.querySelectorAll("[data-tela-izvele]").forEach(lauks => lauks.addEventListener("change", () => {
    if (lauks.name === "aksesuars" && lauks.value === "nav" && lauks.checked) {
      piederumi.forEach(a => { a.checked = false; });
    }
    if (lauks.name === "frizura" || lauks.name === "apgerbs") {
      saglabatasIzveles[aktivaisTels][lauks.name] = lauks.value;
    }
    if (lauks.name === "dzimums") mainitGarderobi(lauks.value);
    atjaunotTelu();
  }));
  cilnes.forEach(p => p.addEventListener("click", () => paraditGarderobi(p.dataset.cilne)));
  telaForma.querySelector(".garderobas-cilnes").hidden = false;
  mainitGarderobi(aktivaisTels);
  paraditGarderobi(aktiva);
  atjaunotTelu();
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
