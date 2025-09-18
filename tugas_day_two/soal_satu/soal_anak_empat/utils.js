export function cekganjilgenap(angka) {
    if (angka % 2 === 0) {
        return "genap";
    } else {
        return "ganjil";
    }
};

export function balikString(str) {
    return str.split("").reverse().join("");
};

export function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};