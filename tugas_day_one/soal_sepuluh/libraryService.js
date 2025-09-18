import { dataBuku } from "./books.js";

export function getAllBooks() {
    return dataBuku;
};

export function addBook(newBook) {
    dataBuku.push(newBook);
    return newBook;
};

export function findBookByTitle(title) {
    return dataBuku.find(book => book.title === title);
};