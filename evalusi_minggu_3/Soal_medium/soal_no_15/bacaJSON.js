const jsonString = '{"nama" : "Budi", "status": "inactive"}';
const obj = JSON.parse(jsonString);

obj.status = "active";

const jsonStringBaru = JSON.stringify(obj);

console.log(jsonStringBaru);