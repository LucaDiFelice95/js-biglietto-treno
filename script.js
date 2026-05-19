'use strict';

let travelKm = Number(prompt('Quanti chilometri devi percorrere'));
let age = Number(prompt('Quanti  anni hai?'));
let ticketPrice = travelKm * 0.21;

if (age < 18) {
  let finalPrice = ticketPrice * 0.8;
  console.log(
    `Hai meno di 18 anni quindi hai uno sconto del 20%: ${finalPrice.toFixed(2)}`,
  );
} else if (age > 65) {
  let finalPrice = ticketPrice * 0.6;
  console.log(
    `Hai più di 65 anni quindi hai uno sconto del 40%: ${finalPrice.toFixed(2)}`,
  );
}
