class Book {
    id;
    title;
    author;
    year;
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}
class TextBook extends Book {
    grade;
    constructor(id, title, author, year, grade) {
        super(id, title, author, year);
        this.grade = grade;
    }
}
class Comic extends Book {
    studio;
    constructor(id, title, author, year, studio) {
        super(id, title, author, year);
        this.studio = studio;
    }
}
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    getBookById(id) {
        return this.books.find((book) => book.id === id);
    }
    removeBook(id) {
        this.books = this.books.filter((book) => book.id !== id);
    }
    updateBook(id, updatedBook) {
        let book = this.books.find((book) => book.id === id);
        if (book) {
            book = updatedBook;
        }
        else {
            console.log("Không tìm thấy sách");
        }
    }
    listBooks() {
        return this.books;
    }
    findBooksByTitleOrAuthor(searchTerm) {
        return this.books.filter((book) => book.title.includes(searchTerm) || book.author.includes(searchTerm));
    }
    getTotalBooks() {
        return this.books.length;
    }
    findBookByYear(year) {
        return this.books.filter((book) => book.year === year);
    }
}
let lib = new Library();
lib.addBook({ id: 1, title: "book1", author: "author1", year: 2025, grade: 5 });
lib.addBook({ id: 1, title: "book1", author: "author1", year: 2025, studio: 5 });
let string = prompt("Nhập chuỗi");
console.log(string);
export {};
