import { writeFile } from "fs/promises";
const produk = [
    { id: 1, nama: "Baju Anak", harga: 75000, stok: 10 },
    { id: 2, nama: "Celana Anak", harga: 50000, stok: 15 },
    { id: 3, nama: "Sepatu Anak", harga: 120000, stok: 5 },
    { id: 4, nama: "Topi Anak", harga: 30000, stok: 20 },
    { id: 5, nama: "Tas Anak", harga: 90000, stok: 8 }
];

const jsonString = JSON.stringify(produk, null, 2);

await writeFile("./produk.json", jsonString, "utf-8");
console.log("Data produk telah disimpan ke produk.json");

import { readFile } from "fs/promises";

const data = await readFile("./produk.json", "utf-8");
const produkDibaca = JSON.parse(data);

console.log("Data produk yang dibaca dari produk.json:");
console.log(produkDibaca); 