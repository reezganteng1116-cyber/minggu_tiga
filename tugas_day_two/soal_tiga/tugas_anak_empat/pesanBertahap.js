async function pesanBertahap() {
    const stepOne = ("Start!");
    setTimeout(() => {
        console.log(stepOne);
    }, 2000);

    const stepTwo = ("Process...");
    setTimeout(() => {
        console.log(stepTwo);
    }, 4000);

    const stepthree = ("Done!");
    setTimeout(() => {
        console.log(stepthree);
    }, 6000);
};
pesanBertahap();