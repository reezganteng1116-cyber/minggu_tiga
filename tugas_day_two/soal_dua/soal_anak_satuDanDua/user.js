const dataUser = [
    {nama: "Andi", umur: 20, email:"andi@example.com"},
    {nama: "Budi", umur: 25, email:"budi@example.com"},
    {nama: "Tono", umur: 30, email:"tono@example.com"}
];

const jsonString = JSON.stringify(dataUser);
console.table(jsonString);

import { readFileSync } from "fs";

const raw = readFileSync("./userService.json", "utf-8");
const dataUserJSON = JSON.parse(raw);

console.log("Data dari JSON:", dataUserJSON);
