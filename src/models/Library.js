// ./src/models/Library.js

import Book from "./Book.js";
import HTMLHandler from "../utils/HTMLHandler.js";

/**
 * Represents a library that stores and renders a collection of books.
 */
class Library {
	/**
	 * Creates a Library instance.
	 * @param {HTMLElement} [container] - Optional container for rendering.
	 */
	constructor(container = document.getElementById("root")) {
		/** @type {Book[]} */
		this.books = [];

		/** @type {HTMLHandler} */
		this.renderer = new HTMLHandler(container);
	}

	/**
	 * Adds a book to the library if it does not already exist.
	 * @param {Book} book - The book to add.
	 * @throws {Error} If the argument is not an instance of Book.
	 */
	addBook(book) {
		if (!(book instanceof Book)) {
			throw new Error(
				"Only instances of Book can be added to the library.",
			);
		}

		if (!this.hasBook(book.isbn)) {
			this.books.push(book);
			return;
		}

		console.warn(
			`Book with ISBN ${book.isbn} already exists in the library.`,
		);
	}

	/**
	 * Checks if a book exists in the library by ISBN.
	 * @param {string} isbn - The ISBN to check.
	 * @return {boolean} True if book exists, otherwise false.
	 */
	hasBook(isbn) {
		return this.books.some((book) => book.isbn === isbn);
	}

	/**
	 * Finds the index of a book by ISBN.
	 * @param {string} isbn - The ISBN of the book.
	 * @return {number} Index of the book, or -1 if not found.
	 */
	findBookIndex(isbn) {
		return this.books.findIndex((book) => book.isbn === isbn);
	}

	/**
	 * Prints all books in the library.
	 */
	print() {
		const viewModel = this._buildViewModel();
		this.renderer.render(viewModel);
	}

	/**
	 * Builds a rendering structure for the UI.
	 * @return {Object<string, Array<*>>} Structured data for rendering.
	 * @private
	 */
	_buildViewModel() {
		return {
			p: [`Total books: ${this.books.length}`, "Books in the library:"],
			ol: this.books.map((book) => book.toString()),
		};
	}
}

export default Library;
