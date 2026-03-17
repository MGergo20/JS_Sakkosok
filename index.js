import { megjelenit, tablazatMegjelenito } from "./tablazatMegjelenit.js";
import { SAKKLISTA } from "./adat.js";
import { rendezesEsemenykezelok } from "./fuggvenyek.js";

let tablazatElem = document.querySelector("#tablazat_belso");

tablazatMegjelenito(SAKKLISTA, tablazatElem)


rendezesEsemenykezelok(SAKKLISTA,tablazatElem);


