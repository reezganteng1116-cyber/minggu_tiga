import { daftarNama, tambahNama, hapusNama, tampilkanNama } from "./names.js";

console.log("Daftar Nama Awal:", tampilkanNama());

tambahNama("Dewi");
console.log("Setelah Menambah Nama 'Dewi':", tampilkanNama());

hapusNama("Budi");
console.log("Setelah Menghapus Nama 'Budi':", tampilkanNama());

console.log("Daftar total semua nama:", daftarNama);