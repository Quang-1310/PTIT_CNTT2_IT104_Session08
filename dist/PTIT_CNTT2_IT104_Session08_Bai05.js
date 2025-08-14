function findOdd(arr) {
    return arr.find(item => item % 2 === 0);
}
let arr = findOdd([1, 2, 3, 4, 5]);
console.log(arr);
export {};
