// 1. Chiediamo all'utente quanti tiri devono effettuare i giocatori
// prompt() ci restituisce una stringa, quindi la trasformiamo in numero con parseInt()
let numeroTiri = parseInt(prompt("Quanti tiri di dado devono fare i giocatori?"));

// 2. Dichiariamo la nostra funzione classica
function giocaADadi(tiri) {
    
    // Dichiariamo i punteggi di partenza dei due giocatori
    let punteggioGiocatore1 = 0;
    let punteggioGiocatore2 = 0;

    // 3. Creiamo un ciclo for che si ripete per il numero di tiri scelti
    for (let i = 0; i < tiri; i++) {
        
        // Tiro del Giocatore 1 usando ESATTAMENTE la formula del TIPS
        let tiro1 = Math.floor(Math.random() * (6 + 1 - 1) + 1);
        // Sommiamo il risultato al punteggio totale del Giocatore 1
        punteggioGiocatore1 = punteggioGiocatore1 + tiro1;

        // Tiro del Giocatore 2 usando la stessa formula
        let tiro2 = Math.floor(Math.random() * (6 + 1 - 1) + 1);
        // Sommiamo il risultato al punteggio totale del Giocatore 2
        punteggioGiocatore2 = punteggioGiocatore2 + tiro2;
    }

    // 4. Stampiamo in console i risultati parziali con la concatenazione classica
    console.log("Punteggio totale Giocatore 1: " + punteggioGiocatore1);
    console.log("Punteggio totale Giocatore 2: " + punteggioGiocatore2);

    // 5. Controlliamo chi ha vinto usando if, else if e else
    if (punteggioGiocatore1 > punteggioGiocatore2) {
        console.log("Il vincitore è il Giocatore 1!");
    } else if (punteggioGiocatore2 > punteggioGiocatore1) {
        console.log("Il vincitore è il Giocatore 2!");
    } else {
        console.log("Incredibile, è un pareggio!");
    }
}

// 6. Richiamiamo (invochiamo) la funzione passandole il numero di tiri inserito dall'utente
giocaADadi(numeroTiri);