// Zeer goed gedaan!

// Opgave 1: ok

let leeftijd = 18;

if (leeftijd >= 18) {
  console.log("Toegang toegestaan");
} else {
  console.log("Toegang Geweigerd");
}

console.log("-------------------------");

// Opgave 2: ok

let getal = 40;

if (getal > 0) {
  console.log(`Het getal ${getal} is positief`);
} else if (getal == 0) {
  console.log(`Het getal ${getal} is 0`);
} else {
  console.log(`Het getal ${getal} is negatief`);
}

console.log("------------------------------------");

// Opgave 3: ok

if (getal % 2 == 0) {
  console.log(`Het getal ${getal} is even`);
} else {
  console.log(`Het getal ${getal} is oneven`);
}

console.log("----------------------");

// Opgave 4: ok

let bedrag = 594;
let nieuwBedrag = 0;

if (bedrag > 50) {
  nieuwBedrag = bedrag - (bedrag / 100) * 10;
  console.log(`Je krijg 10% korting! Je nieuw bedrag is ${nieuwBedrag}`);
} else {
  console.log(`Je krijgt geen korting je bedrag blijft ${bedrag}`);
}

console.log("-----------------------------");

// Opgave 5 ok

let score = 20;

if (score < 10) {
  console.log("Onvoldoende");
} else if (score >= 10 && score <= 13) {
  console.log("Voldoende");
} else if (score >= 14 && score <= 17) {
  console.log("Onderscheiding");
} else {
  console.log("Grote onderscheiding");
}

console.log("-------------------------");

// Opgave 6 ok

for (let i = 1; i < 11; i++) {
  console.log(i);
}

console.log("---------------------------");

// Opgave 7 ok

for (let i = 10; i > 0; i--) {
  console.log(i);
}

console.log("Lancering!");

console.log("---------------------------");

// Opgave 8 ok

let getalMaaltafel = 7;

for (let i = 1; i < 11; i++) {
  console.log(`${i} x ${getalMaaltafel} = ${i * getalMaaltafel}`);
}

console.log("-------------------------------");

// Opgave 9 --> je gebruikt hier een andere methode maar ok
for (let i = 0; i < 11; i++) {
  console.log(i * 2);
}

console.log("------------------------------------");

// Opgave 10 ok

let totaal = 0;

for (let i = 0; i < 51; i++) {
  totaal += i;
}

console.log(`Het totaal van de getallen opgetelt van 1-50 is ${totaal}`);

console.log("-----------------------------");

// Opgave 11 ok

let spaargeld = 0;
let weekelijksSpaargeld = 15;
let totaalSparen = 100;
let wekenGespaard = 0;

while (spaargeld <= 100) {
  spaargeld = spaargeld + weekelijksSpaargeld;
  wekenGespaard++;
}

console.log(`Het duurt ${wekenGespaard} weken om ${totaalSparen} te sparen`);

console.log("---------------------------------");

// Opgave 12 ok

let getalVerdubbelen = 1;

while (getalVerdubbelen < 1000) {
  getalVerdubbelen = getalVerdubbelen * 2;
  console.log(getalVerdubbelen);
}

// Opgave 13 ok

const pogingen = ["1234", "admin", "welkom", "geheim123", "test"];
let k = 0;

while (k < pogingen.length) {
  if (pogingen[k] !== "geheim123") {
    console.log(`Het wachtwoord ${pogingen[k]} is verkeerd!`);
    k++;
  } else {
    console.log(`Het wachtwoord ${pogingen[k]} is juist`);
    break;
  }
}

console.log("---------------------------------");

// Opgave 14 iet wat vreemde condition in je while lus maar ok

let batterij = 20;
let minuten = 0;

while (batterij + 15 < 100) {
  batterij += 15;
  minuten++;
}

console.log(`Het duurde ${minuten} om tot ${batterij}% op te laden`);

console.log("--------------------------");

// Opgave 15 ok
console.log(3 ** 3);
let macht = 0;

while (3 ** macht < 500) {
  console.log(`3 tot de ${macht} is ${3 ** macht}`);
  macht++;
}

console.log("-----------------------");

// Opgave 16 ok

for (let i = 0; i < 21; i++) {
  if (i == 13) {
    console.log("Ongeluksgetal Gevonden, ik stop!");
    break;
  }
}

console.log("------------------");

// Opgave 17 ok

for (let i = 1; i < 16; i++) {
  if (i == 10) {
    continue;
  }
  console.log(i);
}

console.log("----------------------");

// Opgave 18 ok
for (let i = 1; i < 101; i++) {
  if (i % 7 == 0 && i % 3 == 0) {
    console.log(i);
    break;
  }
}

console.log("--------------------");

// Opgave 19 ok

const cijfers = [12, -5, 8, -2, 10, 0, -9, 4];
let positiefOpgeteld = 0;

for (let i = 0; i < cijfers.length; i++) {
  if (cijfers[i] > 0) {
    positiefOpgeteld = cijfers[i] + positiefOpgeteld;
  } else if ((cijfers[i] < 0) | (cijfers[i] == 0)) {
    continue;
  }
}

console.log(`Alle positieve getallen opgeteld is ${positiefOpgeteld}`);

console.log("----------------------");

// Opgave 20 ok
const bestellingen = [25, 60, 0, 120, -10, 45, 999, 30];
let totaalBestelling = 0;

for (let i = 0; i < bestellingen.length; i++) {
  if ((bestellingen[i] === 0) | (bestellingen[i] < 0)) {
    continue;
  } else if (bestellingen[i] === 999) {
    break;
  } else {
    totaalBestelling = totaalBestelling + bestellingen[i];
  }
}

console.log(`Het totaal bedrag van de bestelling is ${totaalBestelling}`);
