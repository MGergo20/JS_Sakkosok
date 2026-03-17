import { megjelenit, tablazatMegjelenito } from "./tablazatMegjelenit.js";
import { SAKKLISTA } from "./adat.js";
import { rendezesEsemenykezelok, rendezesEsemenykezelokCsokk, sakkSzamolas } from "./fuggvenyek.js";

let tablazatElem = document.querySelector("#tablazat_belso");

tablazatMegjelenito(SAKKLISTA, tablazatElem)


rendezesEsemenykezelok(SAKKLISTA,tablazatElem);
rendezesEsemenykezelokCsokk(SAKKLISTA, tablazatElem)


sakkSzamolas()