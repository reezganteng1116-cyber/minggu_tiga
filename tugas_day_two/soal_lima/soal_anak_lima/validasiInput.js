function validasi(data, callback) {
    if (callback(data)) {
        console.log("Data anda valid!", data);
    } else {
        console.log("Data anda kurang valid!", data);
    }
};

function cekAngkaPositif(angka) {
    return angka > 0;
}

validasi(10, cekAngkaPositif);
validasi(-5, cekAngkaPositif);