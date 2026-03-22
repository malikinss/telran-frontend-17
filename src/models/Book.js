// ./src/models/Book.js

/**
 * Represents a book entity in a library.
 */
class Book {
	/**
	 * Creates a new Book instance.
	 *
	 * @param {string} isbn - Unique identifier of the book.
	 * @param {string} title - Title of the book.
	 * @param {string} author - Author of the book.
	 * @param {number|string} year - Year of publishing.
	 * @throws {TypeError} If any required field is invalid.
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

		// Prevent accidental property mutations
		Object.freeze(this);
	}

	/**
	 * Returns a human-readable string representation of the book.
	 *
	 * @return {string} Formatted string: "Title by Author (Year) [ISBN: ...]"
	 */
	toString() {
		return `${this.title} by ${this.author} (${this.year}) [ISBN: ${this.isbn}]`;
	}

	/**
	 * Validates constructor parameters.
	 *
	 * @param {string} isbn
	 * @param {string} title
	 * @param {string} author
	 * @param {number|string} year
	 * @throws {TypeError} If validation fails.
	 * @private
	 */
	_validate(isbn, title, author, year) {
		if (typeof isbn !== "string" || !isbn.trim()) {
			throw new TypeError("ISBN must be a non-empty string.");
		}

		if (typeof title !== "string" || !title.trim()) {
			throw new TypeError("Title must be a non-empty string.");
		}

		if (typeof author !== "string" || !author.trim()) {
			throw new TypeError("Author must be a non-empty string.");
		}

		const parsedYear = Number(year);
		if (!Number.isInteger(parsedYear) || parsedYear <= 0) {
			throw new TypeError("Year must be a positive integer.");
		}
	}

	/**
	 * Creates a Book instance from a plain object.
	 *
	 * @param {{isbn: string, title: string, author: string, year: number|string}} obj
	 * @return {Book}
	 */
	static fromObject(obj) {
		return new Book(obj.isbn, obj.title, obj.author, obj.year);
	}
}

export default Book;
