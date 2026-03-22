// ./src/models/Library.js

import Book from "./Book.js";

/**
 * Represents a library containing a collection of books.
 */
class Library {
	constructor() {
		/**
		 * Internal array of Book instances.
		 * @type {Book[]}
		 * @private
		 */
		this._books = [];
	}

	/**
	 * Adds a book to the library.
	 *
	 * @param {Book} book - The book instance to add.
	 * @return {boolean} True if added, false if ISBN already exists.
	 * @throws {TypeError} If the argument is not a Book instance.
	 */
	addBook(book) {
		if (!(book instanceof Book)) {
			throw new TypeError("Only instances of Book can be added.");
		}

		if (!this.hasBook(book.isbn)) {
			this._books.push(book);
			return true;
		}

		alert(`Book with ISBN ${book.isbn} already exists.`);
		return false;
	}

	/**
	 * Checks if a book with the given ISBN exists in the library.
	 *
	 * @param {string} isbn - ISBN to check.
	 * @return {boolean} True if book exists, false otherwise.
	 */
	hasBook(isbn) {
		return this._books.some((book) => book.isbn === isbn);
	}

	/**
	 * Finds the index of a book by ISBN.
	 *
	 * @param {string} isbn - ISBN of the book to find.
	 * @return {number} Index of the book, or -1 if not found.
	 */
	findBookIndex(isbn) {
		return this._books.findIndex((book) => book.isbn === isbn);
	}

	/**
	 * Removes a book by ISBN.
	 *
	 * @param {string} isbn - ISBN of the book to remove.
	 * @return {boolean} True if removed, false if not found.
	 */
	removeBook(isbn) {
		const index = this.findBookIndex(isbn);
		if (index !== -1) {
			this._books.splice(index, 1);
			return true;
		}
		return false;
	}

	/**
	 * Returns all books in the library.
	 *
	 * @return {Book[]} Shallow copy of books array.
	 */
	getAllBooks() {
		return [...this._books];
	}

	/**
	 * Returns the total number of books in the library.
	 *
	 * @return {number}
	 */
	getTotalBooks() {
		return this._books.length;
	}

	/**
	 * Finds a book by ISBN.
	 *
	 * @param {string} isbn - ISBN of the book to find.
	 * @return {Book|null} The book if found, or null.
	 */
	findBook(isbn) {
		return this._books.find((book) => book.isbn === isbn) || null;
	}
}

export default Library;
