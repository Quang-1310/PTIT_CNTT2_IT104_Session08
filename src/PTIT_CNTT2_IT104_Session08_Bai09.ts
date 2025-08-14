function flatten<T>(arr: any[]): T[] {
    let result: T[] = [];

    for (let item of arr) {
        if (Array.isArray(item)) {
            result = result.concat(flatten<T>(item));
        } else {
            result.push(item);
        }
    }

    return result;
}

let arr = [1, [2, [3, 4], 5], 6];
console.log(flatten(arr));


