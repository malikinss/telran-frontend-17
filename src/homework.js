// ./src/homework.js

import Book from "./models/Book.js";
import Library from "./models/Library.js";
import InputHandler from "./utils/InputHandler.js";

/**
 * Main entry point for the library management system.
 * Continuously prompts the user to enter book data,
 * adds valid books to the library, and prints all books at the end.
 */
function main() {
	const library = new Library();
	const inputHandler = new InputHandler();

	let inputData = inputHandler.getInputData();

	while (inputData) {
		try {
			const [isbn, title, author, yearStr] = inputData;
			const book = new Book(isbn, title, author, yearStr);
			library.addBook(book);
		} catch (err) {
			console.error("Error creating or adding book:", err.message);
		}

		inputData = inputHandler.getInputData();
	}

	library.print();
}

main();
