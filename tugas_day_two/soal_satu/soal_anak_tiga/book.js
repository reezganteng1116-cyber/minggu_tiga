export const daftarBuku = [
    {id: 1, judul: "Harry Potter", penulis: "J.K. Rowling", tahun: 1997},
    {id: 2, judul: "The Hobbit", penulis: "J.R.R. Tolkien", tahun: 1937},
    {id: 3, judul: "1984", penulis: "George Orwell", tahun: 1949},
    {id: 4, judul: "To Kill a Mockingbird", penulis: "Harper Lee", tahun: 1960},
    {id: 5, judul: "The Great Gatsby", penulis: "F. Scott Fitzgerald", tahun: 1925}
];

export function tambahBuku(bukuBaru) {
    daftarBuku.push(bukuBaru);
};

export function cariBuku(judul) {
    return daftarBuku.find(buku => buku.judul.toLowerCase() === judul.toLowerCase());
};

export function hapusBuku(id) {
    const index = daftarBuku.findIndex(buku => buku.id === id);
    if (index !== -1) {
        daftarBuku.splice(index, 1);
        return true;
    }
    return false;
};