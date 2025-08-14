function combine<T, U>(a:T, b:U): T & U{
    return {...a, ...b};
}

interface Person{
    name: string;
    age: number;
}

interface Job{
    title: string;
    company: string;
}

let person: Person = {name: "Quang", age: 18};
let job: Job = {title: "Dev", company: "Rikkei"};

let combined = combine(person, job);
console.log(combined.name);
console.log(combined.title);

