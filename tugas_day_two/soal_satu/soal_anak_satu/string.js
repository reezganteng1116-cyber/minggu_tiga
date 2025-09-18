export const stringManipulation = [
    {nama: "Uppercase", fungsi: (str) => str.toUpperCase()},
    {nama: "Lowercase", fungsi: (str) => str.toLowerCase()},
    {nama: "Capitalize", fungsi: (str) => str.charAt(0).toUpperCase() + str.slice(1)},
    {nama: "Reverse", fungsi: (str) => str.split('').reverse().join('')}
];

export function toLowerCase(str) {
    return str.toLowerCase();
};

export function toUpperCase(str) {
    return str.toUpperCase();
};

export function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
};

export function reverseString(str) {
    return str.split('').reverse().join('');
};