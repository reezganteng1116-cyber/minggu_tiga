import prayerTimes from "./component/prayerTimes.js";
const apiPrayerTimes = await prayerTimes();
const jadwals = apiPrayerTimes.jadwal.data.jadwal;
const lokasi = apiPrayerTimes.location;

const prayerTimeSholat = [
    { nama: "Shubuh", jadwal: jadwals.subuh },
    { nama: "Dzuhur", jadwal: jadwals.dzuhur },
    { nama: "Ashar", jadwal: jadwals.ashar },
    { nama: "Maghrib", jadwal: jadwals.maghrib },
    { nama: "Isya", jadwal: jadwals.isya },
];

function render() {
    const prayerTime = document.getElementById("prayerTimes");
    prayerTime.innerHTML = ""
};
console.log(lokasi);
console.log(jadwals);
console.table(prayerTimeSholat);

render();