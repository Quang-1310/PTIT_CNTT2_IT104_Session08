class Book{
    id: number;
    title: string;
    author: string;
    year: number;
    constructor(id: number, title: string, author: string, year: number){
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}

class TextBook extends Book{
    grade: number;
    constructor(id: number, title: string, author: string, year: number, grade:number){
        super(id, title, author, year);
        this.grade = grade;
    }
}

class Comic extends Book{
    studio: number;
    constructor(id: number, title: string, author: string, year: number, studio:number){
        super(id, title, author, year);
        this.studio = studio;
    }
}

class Library<T extends Book>{
    books: T[] = [];

    addBook(book: T): void{
        this.books.push(book);
    }

    getBookById(id: number): T | undefined {
        return this.books.find((book) => book.id === id)
    }

    removeBook(id: number): void{
        this.books = this.books.filter((book) => book.id !== id);
    }

    updateBook(id: number, updatedBook: T): void{
        let book = this.books.find((book) => book.id === id);
        if(book){
            book = updatedBook;
        }
        else{
            console.log("Không tìm thấy sách");
            
        }
    }

    listBooks(): T[]{
        return this.books;
    }   

    findBooksByTitleOrAuthor(searchTerm: string): T[]{
        return this.books.filter((book) => book.title.includes(searchTerm) || book.author.includes(searchTerm))
    }

    getTotalBooks(): number{
        return this.books.length;
    }

    findBookByYear(year: number){
        return this.books.filter((book) => book.year === year);
    }
}

let lib = new Library<TextBook | Comic>();

lib.addBook({id:1, title:"book1", author:"author1", year: 2025, grade: 5})
lib.addBook({id:1, title:"book1", author:"author1", year: 2025, studio: 5})

let string = prompt("Nhập chuỗi");
console.log(string);
