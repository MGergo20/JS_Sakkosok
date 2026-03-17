import { SAKKLISTA } from "./adat.js";
import { tablazatMegjelenito } from "./tablazatMegjelenit.js";

let pozicio1Elem = document.querySelector("#pozicio1");
let pozicio2Elem = document.querySelector("#pozicio2");
let OKElem = document.querySelector("#OK");

export function rendezesEsemenykezelok(lista, szuloElem) {
  let nevNo = document.getElementById("novekvo");

  nevNo.addEventListener("click", function () {
    console.log(this.id);
    lista.sort(function (a, b) {
      return a.nev < b.nev ? -1 : +1;
    });
    tablazatMegjelenito(lista, szuloElem);
  });
}
export function rendezesEsemenykezelokCsokk(lista, szuloElem) {
  let csokkenoNev = document.getElementById("csokkeno");
  csokkenoNev.addEventListener("click", function () {
    console.log(this.id);
    lista.sort(function (a, b) {
      return a.nev > b.nev ? -1 : +1;
    });
    tablazatMegjelenito(lista, szuloElem);
  });
}
export const OSZLOPOK = {
  a: 1,
  b: 2,
  c: 3,
  d: 4,
  e: 5,
  f: 6,
  g: 7,
  h: 8,
};
export function sakkSzamolas() {
  let pozicio1Elem = document.querySelector("#pozicio1");
  let pozicio2Elem = document.querySelector("#pozicio2");
  let OKElem = document.querySelector("#OK");
  OKElem.addEventListener("click", function () {
    let elsoOszlop = pozicio1Elem.value[0];
    let elsoErtek = pozicio1Elem.value[1];
    let masodiOszlop = pozicio2Elem.value[0];
    let masodikErtek = pozicio2Elem.value[1];
    if (elsoOszlop === masodiOszlop) {
      console.log(elsoOszlop, masodiOszlop);
      alert("Ütik egymást a VEZÉREK egy oszlopban!");
    } else if (elsoErtek === masodikErtek) {
      console.log(elsoErtek, masodikErtek);
      alert("Ütik egymást a VEZÉREK egy sorban!");
    } else if (
      Math.abs(OSZLOPOK[elsoOszlop] - OSZLOPOK[masodiOszlop]) ===
      Math.abs(elsoErtek - masodikErtek)
    ) {
      console.log(elsoOszlop,elsoErtek,masodiOszlop, masodikErtek);
      alert("Ütik egymást a VEZÉREK átlóban!");
    } else {
      alert("Egy jó értéket adtál!");
    }
  });
}
