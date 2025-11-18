// Program pro výpočet průměru známek
let znamky = [1, 2, 3, 1, 2, 1]; // POLE

// VLASTNÍ FUNKCE
function vypocitejPrumer(cisla) {
    let soucet = 0;
    // CYKLUS pro sečtení
    for (let i = 0; i < cisla.length; i++) {
        soucet = soucet + cisla[i];
    }
    return soucet / cisla.length; // SEKVENCE
}

let finalniPrumer = vypocitejPrumer(znamky);

console.log("Známky (Vstup):", znamky);
console.log("Průměr je:", finalniPrumer);

// PODMÍNKA
if (finalniPrumer <= 1.5) {
    console.log("Hodnocení: Průměr je skvělý!"); 
} else {
    console.log("Hodnocení: Průměr je potřeba zlepšit.");
}
