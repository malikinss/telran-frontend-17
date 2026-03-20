// ./src/homework.js

import Book from "./models/Book.js";
import Library from "./models/Library.js";

function main() {
	const library = new Library();
	const inutData = null;
	try {
		const [isbn, title, author, yearStr] = inputData;
		const book = new Book(isbn, title, author, yearStr);
		library.addBook(book);
	} catch (err) {
		console.error("Error creating or adding book:", err.message);
	}

	library.print();
}

main();
