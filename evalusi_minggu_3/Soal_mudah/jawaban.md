## Bagian A
## Soal No 1 
**peratama** perbedaan yang paling mudah itu adalah, Callback Function itu kode yang di yang di tulis agak sedikit lebih panjang di bandingkan Promise, dan juga callback function bisa rawan error apabila callback ada banyak.
**sedangkan** Promise itu mendukung chaining dengan then atau catch, yang di ibaratkan seperti if dan else if, makanya kode dari promise itu cenderung lebih pendek dan mudah di mengerti.
## Soal No 2
**async/await** lebih mudah dibaca di karenakan syntax dari async/await mirip sama kode syntax sinkron yang biasa, sehingga async/await lebih mudah di baca dan mudah di pahami, dan juga di karenakan kode dari async/await itu tidak bertingkat-tingkat seperti chaining, dan kalau ada error yang terjadi bisa langsung menggunakan try...catch,dan penanganan dari synchronous jadi lebih mudah(kurang ngerti mudahnya, tapi kemarin di jelasin jadi lebih m udah di bandingkan dengan chaining).
**Contoh**
**yang Promise Chaining:**
fetch(url)
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.log(err));
**yang async/await**
async function ambilData() {
    try {
        const res = await fetch(url);
        const data = await res.json();
    } catch (err) {
        console.error(err);
    }
};
ambilData();
**(intinya dari callback funtion, Promise Chaining, async/await yang menggunakan try catch, itu sama seperti if dan else if, tapi kalau kode yang akan kita buat di perkirakan kompleks,maka yang paling mudah dipahami dan mudah mencari masalah jika sewaktu-waktu ada error itu adalah kalau nggan Promise Chaining, ya async/await try catch)**
## Soal No 3
**try dan catch** itu secara sederhananya berfungsi seperti if dan else if, tapi try dan catch biasanya untuk menangani masalah API atau menghubungkan antara backand dan frondend.
**Contoh**
Menggunakan try dan catch itu dalam penggunaan API, dan di saat kita mengambil data dari API dan terjadi error,seperti gagal terhubung ke API, atau mungkin penghubung antara backand(kalau aku biasanya pakai sqlite3) dan frondend,dan keduanya gagal terhubung, maka try dan catch bisa menangkap error dan menangani error tanpa membuat aplikasi yang sedang kita kembangkan atau kita kerjakan itu menjadi terhenti karena error koneksi antara API dan frontend.
## Soal No 4
**JSON.stringify()** itu di gunakan untuk mengubah data dari file.json yang berupa object,di ambil dari file.json kemudian di ubah ke tipe data stringJSON di dalam file.js(JavaScript).
**JSON.parse()**itu di gunakan untuk mengubah stringJSON kembali menjadi sebuah object di JavaScript,jadi data diambil dari file.json berupa sebuah objectJSON,kemudian menggunakan**JSON.stringify()**untuk mengubah object menjadi string,setelah menjadi stringJSON,diubah lagi menjadi object-nya JavaScript.
## Soal No 5
**import dan export** ya tentu saja untuk memudahkan seorang programmer, bayangin aja sendiri gimana kalau ada sebuah project atau aplikasi yang sedang dubuat,dan ada 5000 baris kode logika JavaScript,dan sekalinya terjadi error.
## Bagian B
**lihat di file jawaban.js**