import { utesEllenorzes } from "../fuggvenyek.js";

sakkTesztesetek();
function sakkTesztesetek() {
  const tesztEsetek = [
    {
      elso: "a",
      elsoErtek: 1,
      masodik: "b",
      masodikErtek: 2,
      vart: true,
      szoveg: "Ütik egymást átlóban",
    },
    {
      elso: "a",
      elsoErtek: 1,
      masodik: "b",
      masodikErtek: 1,
      vart: true,
      szoveg: "Ütik egymást egy sorban",
    },
    {
      elso: "a",
      elsoErtek: 1,
      masodik: "a",
      masodikErtek: 8,
      vart: true,
      szoveg: "Ütik egymást egy oszlopban",
    },
    {
      elso: "b",
      elsoErtek: 2,
      masodik: "a",
      masodikErtek: 1,
      vart: true,
      szoveg: "Ütik egymást átlóban",
    },
    {
      elso: "a",
      elsoErtek: 1,
      masodik: "e",
      masodikErtek: 8,
      vart: false,
      szoveg: "Nem ütik egymást!",
    },
    {
      elso: "b",
      elsoErtek: 2,
      masodik: "b",
      masodikErtek: 2,
      vart: true,
      szoveg: "Ütik egymást egy sorban fordítottan",
    },
    
  ];

  for (let index = 0; index < tesztEsetek.length; index++) {
    console.assert(
      utesEllenorzes(
        tesztEsetek[index].elso,
        tesztEsetek[index].elsoErtek,
        tesztEsetek[index].masodik,
        tesztEsetek[index].masodikErtek,
      ) === tesztEsetek[index].vart,
      tesztEsetek[index].szoveg,
    );
  }
  console.log("A teszt lefutott");
}
