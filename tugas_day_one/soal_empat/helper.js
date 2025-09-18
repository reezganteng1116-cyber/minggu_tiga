import {data} from '../soal_tiga/produk.js';

function formatRupiah(angka) {
  let numberString = angka.toString(),
      sisa = numberString.length % 3,
      rupiah = numberString.substr(0, sisa),
      ribuan = numberString.substr(sisa).match(/\d{3}/g);

  if (ribuan) {
    let separator = sisa ? "." : "";
    rupiah += separator + ribuan.join(".");
  }

  return "Rp " + rupiah;
};

data.forEach(item => {
    console.log(`${item.nama}: ${formatRupiah(item.harga)}`);
});
