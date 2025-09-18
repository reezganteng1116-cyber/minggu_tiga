function kalkulasi(angka1, angka2, callback) {
    return callback(angka1, angka2);
};

function tambah(a, b) {
    return a + b;
};

function kurang(a, b) {
    return a - b;
};

function kali(a, b) {
    return a * b;
};

function bagi(a, b) {
    return a / b;
};

console.log(kalkulasi(34, 5, tambah));
console.log(kalkulasi(35, 8, kurang));
console.log(kalkulasi(63, 3, kali));
console.log(kalkulasi(54, 4, bagi));