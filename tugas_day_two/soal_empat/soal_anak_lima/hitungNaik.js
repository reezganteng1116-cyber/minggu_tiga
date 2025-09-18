function hitungNaikAngka() {
    let angkaNaik = 0;

    console.log('Mulai hitung naik:');
    const intervalId = setInterval(() => {
        angkaNaik++;
        console.log('Angka naik:', angkaNaik);
          if (angkaNaik === 10) {
        clearInterval(intervalId);
        console.log('Hitungan selesai');
        };
    }, 1000);
};
hitungNaikAngka();
