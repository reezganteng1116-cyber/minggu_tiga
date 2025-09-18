function nambahTitikLoading() {
    let tulisanLoading = "Loading";
    let count = 0;

    const intervalId = setInterval(() => {
        count++;
        console.log(tulisanLoading + ".".repeat(count));

        if (count === 5) {
            clearInterval(intervalId);
        }
    }, 1000);
};
nambahTitikLoading();