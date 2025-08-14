function flatten<T>(arr: T[][]): T[]{
    return arr.flat();
}

let arr1 = [[1, 2], [3, 4], [5, 6]];
let arr2 = [['apple', 'banana'], ['cherry'], ['date', 'elderberry']];

console.log(flatten(arr1));
console.log(flatten(arr2));
