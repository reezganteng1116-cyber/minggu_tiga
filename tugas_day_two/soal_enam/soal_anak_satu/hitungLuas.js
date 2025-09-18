function hitungLuas(angka, callback) {
    return callback(angka);
};

const hasil = hitungLuas(5, function(num) {
    return num * num;
});

console.log("Hasil kuadrat:", hasil);