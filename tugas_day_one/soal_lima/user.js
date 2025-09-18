export const dataUser = [
    { id: 1, nama: "User A", email: "usera@example.com", password: "12345678" },
    { id: 2, nama: "User B", email: "userb@example.com", password: "23456789" },
    { id: 3, nama: "User C", email: "userc@example.com", password: "34567890" }
];

import { getAllUsers, getUserById } from "./userService.js";

console.log("Daftar semua user :", getAllUsers());
console.log("User dengan ID 2 :", getUserById(2));