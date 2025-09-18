async function hitungMundur(n) {
    if (n < 0) {
        return;
    }
    console.log(n);
    await new Promise(resolve => setTimeout(resolve, 1000));
    hitungMundur(n - 1);
};
hitungMundur(10);