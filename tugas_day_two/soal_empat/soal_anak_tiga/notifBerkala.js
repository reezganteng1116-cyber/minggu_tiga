async function notifikasiBerkala() {
    const pesan1 = "Jangan lupa menjaga kesehatan dengan cara minum air putih yang cukup setiap hari.";
    setTimeout(() => {
        console.log(pesan1);
    }, 3000);

    const pesan2 = "Yuk, kita minum air putih sekarang!";
    setTimeout(() => {
        console.log(pesan2);
    }, 6000);

    const pesan3 = "WOI! Minum air putih dulu cok!";
    setTimeout(() => {
        console.log(pesan3);
    }, 9000);
};
notifikasiBerkala();