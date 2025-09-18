function greet(nama, callback) {
    return callback(nama);
};

function sapa(namaUSer) {
    return namaUSer;
};
console.log(greet("Halo Dani!", sapa));