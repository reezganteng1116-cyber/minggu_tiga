import { dataBuku, } from "./books.js";
import { getAllBooks, addBook, findBookByTitle } from "./libraryService.js";

console.log("Daftar Buku:");
getAllBooks().forEach(book => {
    console.log(`${book.id}. ${book.title} by ${book.author} (${book.year})`);
});

console.log("\nMenambahkan buku baru:");
const newBook = {id: 5, title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson", year: 2016};
addBook(newBook);
console.log(`Buku baru ditambahkan: ${newBook.title} by ${newBook.author} (${newBook.year})`);

console.log("\nMencari buku berdasarkan judul:");
const searchTitle = "Deep Work";
const foundBook = findBookByTitle(searchTitle);
if (foundBook) {
    console.log(`Buku ditemukan: ${foundBook.title} by ${foundBook.author} (${foundBook.year})`);
} else {
    console.log(`Buku dengan judul "${searchTitle}" tidak ditemukan.`);
};