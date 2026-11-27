// Opgave 1:

let leeftijd = 18

if(leeftijd >= 18){
    console.log("Toegang toegestaan"); 
}else{
    console.log("Toegang Geweigerd");   
}

console.log("-------------------------");



// Opgave 2:

let getal = 40;

if(getal > 0){
    console.log(`Het getal ${getal} is positief`);
}else if(getal == 0){
    console.log(`Het getal ${getal} is 0`);
}else{
    console.log(`Het getal ${getal} is negatief`);   
}


console.log("------------------------------------");

// Opgave 3:

if(getal % 2 == 0){
    console.log(`Het getal ${getal} is even`);
}else{
    console.log(`Het getal ${getal} is oneven`);
}


console.log("----------------------");

// Opgave 4:

let bedrag = 594
let nieuwBedrag = 0

if(bedrag > 50){
    nieuwBedrag = bedrag-(bedrag/100*10)
    console.log(`Je krijg 10% korting! Je nieuw bedrag is ${nieuwBedrag}`);
}else{
    console.log(`Je krijgt geen korting je bedrag blijft ${bedrag}`);
}

console.log("-----------------------------");

// Opgave 5

let score = 20;

if(score < 10){
    console.log("Onvoldoende");
}else if(score >= 10 && score <= 13){
    console.log("Voldoende");
}else if(score >= 14 && score <= 17){
    console.log("Onderscheiding");
}else{
    console.log("Grote onderscheiding");
}

console.log("-------------------------");

// Opgave 6

for (let i = 1; i < 11; i++) {
    console.log(i);
}

console.log("---------------------------");

// Opgave 7

for (let i = 10; i > 0; i--) {
    console.log(i);
}

console.log("Lancering!");

console.log("---------------------------");

// Opgave 8

let getalMaaltafel = 7

for (let i = 1; i < 11; i++) {
    console.log(`${i} x ${getalMaaltafel} = ${i * getalMaaltafel}`);
}

console.log("-------------------------------");

// Opgave 9
for (let i = 0; i < 11; i++) {
    console.log(i*2);
}

console.log("------------------------------------");

// Opgave 10

let totaal = 0

for (let i = 0; i < 51; i++) {
    totaal += i
}

console.log(`Het totaal van de getallen opgetelt van 1-50 is ${totaal}`);



