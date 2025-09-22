//Soal mudah no 1
const array = [
    {nama: "Buku", harga: 10000},
    {nama: "Pensil", harga: 5000},
    {nama: "Penghapus", harga: 3000}
];

const string = JSON.stringify(array);
console.log(string);

//Soal mudah no 2
function hitungLuas(angka, Callback) {
    return Callback(angka);
};

const hasil = hitungLuas(5, function(num) {
    return num*num;
});

console.log("Hasilnya adalah:", hasil)

//Soal mudah no 3
fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json())
.then(data => {
    console.log(data);
})
.catch(error => {
    console.error('Terdeteksi sebuah error', error)
});


//Soal mudah no 4
// import { readFileSync } from "fs";

// const jsonString = readFileSync("./soal_mudah_no_4.json", "utf-8");
// const dataString = JSON.parse(jsonString);

// console.log("Data dari string json menjadi:", dataString);
//NB: Soal no 4 harus di komen kalau mau lihat output dari soal no 6

//Soal mudah no 5
function sayHello(nama, Callback) {
    return Callback(nama);
};

function sapa(namaUser) {
    setTimeout(() => {
    }, 2000);
    return namaUser;
};
console.log(sayHello("Halo semua!", sapa));

//Soal mudah no 6
document.getElementById("judul").innerText = "Belajar DOM Selection";

//Soal mudah no 7
function pesanDelay() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data berhasil diambil");
        }, 3000);
    });
};

pesanDelay().then((pesan) => {
    console.log(pesan);
});

//Soal mudah no 8
function loginUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Login User");
        }, 1000);
    });
};

function ambilData(prev) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(prev + "Sedang Mengambil data  ")
        }, 1000);
    });
};

function tampilkanDashboard(prev) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(prev + "Tmpilkan Dasboard");
        }, 1000);
    });
};

loginUser()
.then(ambilData)
.then(tampilkanDashboard)
.then((result) => {
    console.log(result);
});

//Soal mudah no 9

const data = document.querySelectorAll("p").forEach(function(paragraf) {
    paragraf.style.color = "blue";
});

//Soal mudah no 10

function bagi(a, b) {
  try {
    if (b === 0) {
      throw new Error("Tidak bisa membagi dengan nol");
    }
    return a / b;
  } catch (error) {
    console.error(error.message);
  }
}


console.log(bagi(10, 2)); 
console.log(bagi(10, 0)); 

//Soal level medium

//Soal medium no 11
