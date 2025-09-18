import { daftarBuku, tambahBuku, cariBuku, hapusBuku} from './book.js';

console.log("Daftar Buku Awal:", daftarBuku);

tambahBuku({id: 6, judul: "The Catcher in the Rye", penulis: "J.D. Salinger", tahun: 1951});
console.log("Setelah Menambah Buku:", daftarBuku);

const bukuDitemukan = cariBuku("1984");
console.log("Hasil Pencarian Buku '1984':", bukuDitemukan);

const hapusBerhasil = hapusBuku(2);
console.log("Hasil Penghapusan Buku ID 2:", hapusBerhasil);
console.log("Daftar Buku Setelah Penghapusan:", daftarBuku);
