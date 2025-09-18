import {dataUser} from "./user.js";

export function getAllUsers() {
    return dataUser;
};

export function getUserById(id) {
    return dataUser.find(user => user.id === id);
};