export default async function prayerTimes() {
    const cityId = 1301; // ID kota, ganti sesuai kebutuhan
    const date = new Date().toISOString().split('T')[0]; // Tanggal hari ini dalam format YYYY-MM-DD
    const getLocation = await fetch("https://api.myquran.com/v2/sholat/kota/semua");
    const getprayerTimes = await fetch (`https://api.myquran.com/v2/sholat/jadwal/${cityId}/${date}`);
    const data = await getLocation.json();
    const prayerTimes = await getprayerTimes.json();

    return {
        location: data,
        jadwal: prayerTimes
    }
}
prayerTimes();
