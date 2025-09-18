const siswaFilePath = "./siswa.json";

async function getAllSiswa() {
    const data = await readFile(siswaFilePath, "utf-8");
    return JSON.parse(data);
}

import { readFile, writeFile } from "fs/promises";

async function rataRataPerSiswa() {
    const allSiswa = await getAllSiswa();
    if (allSiswa.length === 0) return [];

    return allSiswa.map(siswa => {
        const rataRata = siswa.nilai.reduce((a, b) => a + b, 0) / siswa.nilai.length;
        return {
            nama: siswa.nama,
            rataRata: rataRata
        };
    });
}


async function siswaTertinggi() {
    const allSiswa = await getAllSiswa();
    if (allSiswa.length === 0) return null;
    let siswaTertinggi = allSiswa[0];
    let nilaiTertinggi = siswaTertinggi.nilai.reduce((a, b) => a + b, 0) / siswaTertinggi.nilai.length;
    for (const siswa of allSiswa) {
        const rataRata = siswa.nilai.reduce((a, b) => a + b, 0) / siswa.nilai.length;
        if (rataRata > 75 && rataRata > nilaiTertinggi) {
            nilaiTertinggi = rataRata;
            siswaTertinggi = siswa;
        }   
    }
    return siswaTertinggi;
};

console.log(await getAllSiswa());
console.log(await rataRataPerSiswa());
console.log(await siswaTertinggi());