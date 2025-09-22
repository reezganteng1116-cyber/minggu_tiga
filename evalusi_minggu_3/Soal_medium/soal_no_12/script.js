async function ambilUser(id){
    const url = `https://jsonplaceholder.typicode.com/users/${id}`;
    const res = await fetch(url);
    const data = await res.json();
    return data;
};

ambilUser(3).then(user => console.log(user));