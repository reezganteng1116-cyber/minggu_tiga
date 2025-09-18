import { tebakAngka } from "./game.js";

const tebakanUser = parseInt(prompt("Tebak angka antara 1 sampai 10:"));
if (tebakAngka(tebakanUser)) {
    console.log("Selamat! Tebakan Anda benar.");
} else {
    console.log("Maaf! Tebakan Anda salah.");
};