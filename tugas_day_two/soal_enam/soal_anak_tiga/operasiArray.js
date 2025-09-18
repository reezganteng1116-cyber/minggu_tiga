const array = [
    {nama: "Jaisy", umur: 18, asal: "Tanggerang"},
    {nama: "Reza", umur: 17, asal: "Lampung"},
    {nama: "Rahman", umur: 19, asal: "Batam"},
    {nama: "Zachil", umur: 18, asal: "Kalimantan Timur"}
];

function operasiArray(data, callback) {
    data.forEach(callback);
};

operasiArray(array, (Element) => {
    console.log("Isi dari semua array adalah:", Element);
});