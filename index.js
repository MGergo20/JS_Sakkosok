import { megjelenit, tablazatMegjelenito } from "./tablazatMegjelenit.js";
import { SAKKLISTA } from "./adat.js";
import {
  rendezesEsemenykezelok,
  rendezesEsemenykezelokCsokk,
  sakkSzamolas,
} from "./fuggvenyek.js";

let tablazatElem = document.querySelector("#tablazat_belso");
let pozicio1Elem = document.querySelector("#pozicio1");
let pozicio2Elem = document.querySelector("#pozicio2");
let OKElem = document.querySelector("#OK");

tablazatMegjelenito(SAKKLISTA, tablazatElem);

rendezesEsemenykezelok(SAKKLISTA, tablazatElem);
rendezesEsemenykezelokCsokk(SAKKLISTA, tablazatElem);

sakkSzamolas(pozicio1Elem, pozicio2Elem);

