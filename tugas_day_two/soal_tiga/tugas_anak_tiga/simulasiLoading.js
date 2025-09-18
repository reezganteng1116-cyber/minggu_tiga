async function simulasiLoading() {1
    const loading =("Loading....!");
    setTimeout(() => {
        console.log(loading);
    }, 2000);
    const selesai = await ("Selesai!");
    setTimeout(() => {
        console.log(selesai);
    }, 4000);
};
simulasiLoading();