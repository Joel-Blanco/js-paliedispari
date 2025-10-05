//////////////////// Palidroma /////////////////////

// Chiedere all’utente di inserire una parola
// Creare una funzione per capire se la parola inserita è palindroma
// NON USARE SPLIT E REVERSE!!! TUTTO CON CICLO FOR

const userWord = prompt("Inserisci una parola per scoprire se è Palidroma o meno").toLowerCase();

if (!/^[A-Za-z]+$/.test(userWord)) {
  console.log("Inserisci una sola parola, non utilizzare spazi ne numeri");
} else {
    if (isPalindrome(userWord)) {
  console.log(`La parola ${userWord} è palindroma.`);
    } else {
  console.log(`La parola ${userWord} non è palindroma.`);
    }
}

//////////////////// Pari e Dispari ////////////////////

// L’utente sceglie pari o dispari e inserisce un numero da 1 a 6.
// Generiamo un numero random (sempre da 1 a 6) per il computer (usando una funzione).
// Sommiamo i due numeri
// Stabiliamo se la somma dei due numeri è pari o dispari (usando una funzione)
// Dichiariamo chi ha vinto.


/*
const userChoice = prompt(`Scegli tra "pari" o "dispari" e scrivi la tua scelta qui sotto`).toLowerCase();
const userNumber = parseInt(prompt("Scegli un numero da 1 a 6 e inseriscilo qui sotto"));

let message;

if (userNumber > 0 && userNumber <= 6) {
    const randomNumber = generateRandomNumber(1, 6);
    const result = userNumber + randomNumber;

    if ((isEven(result) && userChoice === "pari") || (!isEven(result) && userChoice === "dispari")) {
        message = `Hai scelto ${userChoice}, la somma del tuo numero: ${userNumber} e il numero casuale: ${randomNumber} è ${result}, (Hai vinto!)`;
    } else {
        message = `Hai scelto ${userChoice}, la somma del tuo numero: ${userNumber} e il numero casuale: ${randomNumber} è ${result}, (Hai perso...)`;
    }
} else {
    console.log("Inserisci solo un numero da 1 a 6!");
}
console.log(message);
*/

 