import { readFile, writeFile } from 'fs/promises';

async function combineFiles() {

    const fileUser1 = await readFile('./dataUser1.json', 'utf-8');
    const fileUser2 = await readFile('./dataUser2.json', 'utf-8');

    const user1 = JSON.parse(fileUser1);
    const user2 = JSON.parse(fileUser2);

    const combineData = user1.map((user, index) => {
        return {
            ...user,
            ...user2[index]
        };
    });
    await writeFile('./dataGabungan.json', JSON.stringify(combineData, null, 2), 'utf-8');
    console.log('File gabungan data dari dua file.json yang berbeda telah dibuat di dataGabungan.json');
    console.log(combineData);
    console.log('Data dari dataUser1.json:');
    console.log(user1);
    console.log('Data dari dataUser2.json:');
    console.log(user2);
};


combineFiles();