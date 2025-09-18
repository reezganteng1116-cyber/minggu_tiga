async function hitungMundur(detik) {
    for (let i = detik; i >= 0; i--) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log(i);
    };
};
hitungMundur(5);