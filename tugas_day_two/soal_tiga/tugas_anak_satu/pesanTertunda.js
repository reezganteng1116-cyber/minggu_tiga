async function pesanTertunda() {
    const pesan = await ("Hallo Dunia!");
    setTimeout(() => {
        console.log(pesan);
    }, 3000);
};
pesanTertunda();