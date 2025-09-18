export const dataSiswa = [
    { nama: "Andi", nilai: [85, 97, 90] },
    { nama: "Budi", nilai: [92, 88, 90] },
    { nama: "Citra", nilai: [79, 82, 80] },
    { nama: "Dewi", nilai: [89, 85, 90] },
    { nama: "Eka", nilai: [95, 90, 85] }
];


export function rataRata(data) {
    const rataNilai = data.reduce((total, siswa) => total + siswa.nilai.reduce((a, b) => a + b, 0) / siswa.nilai.length, 0) / data.length;
    return rataNilai;
};

export function nilaiTertinggi(data) {
    const nilaiTertinggi = Math.max(...data.map(siswa => siswa.nilai.reduce((a, b) => a + b, 0) / siswa.nilai.length));
    return data.find(siswa => siswa.nilai.reduce((a, b) => a + b, 0) / siswa.nilai.length === nilaiTertinggi);
};

export function nilaiTerendah(data) {
    const nilaiTerendah = Math.min(...data.map(siswa => siswa.nilai.reduce((a, b) => a + b, 0) / siswa.nilai.length));
    return data.find(siswa => siswa.nilai.reduce((a, b) => a + b, 0) / siswa.nilai.length === nilaiTerendah);
};