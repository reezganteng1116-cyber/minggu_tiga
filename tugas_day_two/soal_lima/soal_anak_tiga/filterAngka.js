const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

function filterAngka(arr, callback) {
    return arr.filter(callback);
}


function genap(angka) {
    return angka % 2 === 0; 
}


function ganjil(angka) {
    return angka % 2 !== 0; 
}

console.log("Angka Genap:", filterAngka(array, genap));
console.log("Angka Ganjil:", filterAngka(array, ganjil));
