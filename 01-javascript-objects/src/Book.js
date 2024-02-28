export class Book {
  // TODO: add constructor
  constructor(title, author, ISBN, publicationYear) {
    this.title = title;
    this.author = author;
    this.ISBN = ISBN;
    this.publicationYear = publicationYear;
  }
  // TODO: add the print method
  print() {
    return `Title: ${this.title}\nAuthor: ${this.author}\nISBN: ${this.ISBN}\nPublication Year: ${this.publicationYear}`;
  }
}
