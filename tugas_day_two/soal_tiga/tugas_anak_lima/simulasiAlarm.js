async function simulasiAlarm(detik = 10) {
    for (let i = detik; i >= 0; i--) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log(i);
    };
    console.log("WAKTU HABIS! WAKTUNYA BELAJAR! 🚨🚨🚨");
};
simulasiAlarm();
