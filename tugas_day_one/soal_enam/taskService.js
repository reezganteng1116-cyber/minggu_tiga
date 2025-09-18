export const daftarTask = [
    { id: 1, judul: "Membuat halaman login", completed: false },
    { id: 2, judul: "Membuat halaman dashboard", completed: false },
    { id: 3, judul: "Membuat halaman profil", completed: false }
];

export function getAllTasks() {
    return daftarTask;
};

export function addTask(judul) {
    const newTask = {
        id: daftarTask.length + 1,
        judul: judul,
        completed: false
    };
    daftarTask.push(newTask);
};

export function delerteTask(id) {
    const index = daftarTask.findIndex(task => task.id === id);
    if (index !== -1) {
        daftarTask.splice(index, 1);
    }
};