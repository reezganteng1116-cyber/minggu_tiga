import { dataUser } from "../soal_lima/user.js";

function login(nama, password) {
    const user = dataUser.find(user => user.nama === nama && user.password === password);
    if (user) {
        return `Login berhasil! Selamat datang, ${user.nama}.`;
    } else {
        return "Login gagal! Nama atau password salah.";
    }
;}
console.log(login("User A", "12345678"));
console.log(login("User B", "wrongpassword"));

function register(nama, password) {
    const existingUser = dataUser.find(user => user.nama === nama);
    if (existingUser) {
        return "Registrasi gagal! Nama sudah digunakan.";
    } else {
        const newUser = { id: dataUser.length + 1, nama, password };
        dataUser.push(newUser);
        return `Registrasi berhasil! Selamat datang, ${newUser.nama}.`;
    }
};
console.log(register("User D", "45678901"));
console.log(register("User A", "newpassword"));