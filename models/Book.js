// ./src/models/Book.js

/**
 * Represents a book entity in the library.
 */
class Book {
	/**
	 * Creates a Book instance.
	 * @param {string} isbn - Unique identifier of the book.
	 * @param {string} title - Title of the book.
	 * @param {string} author - Author of the book.
	 * @param {number|string} year - Year of publishing.
	 * @throws {Error} If required fields are invalid.
	 */
	constructor(isbn, title, author, year) {
		this._validate(isbn, title, author, year);

		/** @type {string} */
		this.isbn = isbn;

		/** @type {string} */
		this.title = title;

		/** @type {string} */
		this.author = author;

		/** @type {number} */
		this.year = Number(year);

		// Optional: prevent accidental mutations (mid+ practice)
		Object.freeze(this);
	}

	/**
	 * Returns a formatted string representation of the book.
	 * @return {string}
	 */
	toString() {
		return `${this.title} by ${this.author} (${this.year}) [ISBN: ${this.isbn}]`;
	}

	/**
	 * Validates constructor input.
	 * @param {string} isbn
	 * @param {string} title
	 * @param {string} author
	 * @param {number|string} year
	 * @throws {Error}
	 * @private
	 */
	_validate(isbn, title, author, year) {
		if (!isbn || typeof isbn !== "string") {
			throw new Error("ISBN must be a non-empty string.");
		}

		if (!title || typeof title !== "string") {
			throw new Error("Title must be a non-empty string.");
		}

		if (!author || typeof author !== "string") {
			throw new Error("Author must be a non-empty string.");
		}

		const parsedYear = Number(year);
		if (!Number.isInteger(parsedYear) || parsedYear <= 0) {
			throw new Error("Year must be a positive integer.");
		}
	}
}

export default Book;
