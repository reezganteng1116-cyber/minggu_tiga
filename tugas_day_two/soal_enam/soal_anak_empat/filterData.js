const semuaAngka = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

function filterData(data, callback) {
    return data.filter(callback);
};

const angkaGenap = filterData(semuaAngka, (num) => num % 2 === 0);

console.log("Angka genap di dalam array adalah:", angkaGenap);