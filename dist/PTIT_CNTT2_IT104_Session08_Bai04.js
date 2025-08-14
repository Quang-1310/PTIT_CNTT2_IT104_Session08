function combine(a, b) {
    return { ...a, ...b };
}
let person = { name: "Quang", age: 18 };
let job = { title: "Dev", company: "Rikkei" };
let combined = combine(person, job);
console.log(combined.name);
console.log(combined.title);
export {};
