export function megjelenit(
  adat = { nev, nemzetiseg, gyozelmek_szama },
  tablazatElem
) {
  tablazatElem.innerHTML += `
    <tr>
      <td>${adat.nev}</td>
      <td>${adat.nemzetiseg}</td>
      <td>${adat.gyozelmek_szama}</td>
    </tr>
  `;
}


export function tablazatMegjelenito(SAKKLISTA, tablazatElem){
    tablazatElem.innerHTML = "";
    for (let i = 0; i < SAKKLISTA.length; i++) {
        megjelenit(SAKKLISTA[i],tablazatElem);
    }
    
}