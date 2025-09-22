function getProduk(stok) {
    return new Promise((resolve, reject) => {
        if (stok >0) {
            resolve("Produk tersedia!");
        } else {
            reject("Produk sudah habis!");
        }
    });
};

getProduk(5)
.then(msg => console.log(msg))
.catch(err => console.log(err));

getProduk(0)
.then(msg => console.log(msg))
.catch(err => console.log(err));