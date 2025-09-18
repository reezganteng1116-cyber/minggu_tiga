export const daftarNama = [
    "Alya",
    "Budi",
    "Cindy"
];

export function tambahNama(nama) {
    daftarNama.push(nama);
};
export function hapusNama(nama) {
    const index = daftarNama.indexOf(nama);
    if (index !== -1) {
        daftarNama.splice(index, 1);
    }
};
export function tampilkanNama() {
    return daftarNama;
};