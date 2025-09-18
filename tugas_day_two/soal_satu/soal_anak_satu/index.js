import { aritmatika, hitungPenjumlahan, hitungPengurangan, hitungPerkalian, hitungPembagian } from "./math.js";

console.log("Aritmatika:");
aritmatika.forEach((item) => {
    console.log(`${item.nama} (${item.simbol})`);
});
console.log(`5 + 3 = ${hitungPenjumlahan(5, 3)}`);
console.log(`5 - 3 = ${hitungPengurangan(5, 3)}`);
console.log(`5 * 3 = ${hitungPerkalian(5, 3)}`);
console.log(`5 / 3 = ${hitungPembagian(5, 3)}`);
console.log("================================");

import { stringManipulation, toLowerCase, toUpperCase, capitalize, reverseString } from "./string.js";

console.log("Manipulasi String:");
stringManipulation.forEach((item) => {
    console.log(`${item.nama}`);
});
console.log(`"hello" to Uppercase: ${toUpperCase("hello")}`);
console.log(`"WORLD" to Lowercase: ${toLowerCase("WORLD")}`);
console.log(`"hello" Capitalized: ${capitalize("hello")}`);
console.log(`"hello" Reversed: ${reverseString("hello")}`);