function pesan(callback) {
    return callback;
};

const pesanYangDiTampilkan = pesan("Halo Dunia!", function(n) {
    return n;
});

console.log(pesanYangDiTampilkan);