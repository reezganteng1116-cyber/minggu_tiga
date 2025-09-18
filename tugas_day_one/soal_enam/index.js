import { addTask } from "./taskService.js";

addTask("Membuat halaman login");
addTask("Membuat halaman dashboard");
addTask("Membuat halaman profil");

import { getAllTasks } from "./taskService.js";

console.log(getAllTasks());

import { delerteTask } from "./taskService.js";
delerteTask(2);