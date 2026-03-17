import { megjelenit, tablazatMegjelenito } from "./tablazatMegjelenit.js";
import { SAKKLISTA } from "./adat.js";

let tablazatElem = document.querySelector("#tablazat_belso");

tablazatMegjelenito(SAKKLISTA, tablazatElem)