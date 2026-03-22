// ./src/view/LibraryView.js

import Library from "../models/Library.js";
import HTMLHandler from "../utils/HTMLHandler.js";
import Book from "../models/Book.js";

/**
 * Handles rendering and interaction of the Library UI.
 */
class LibraryView {
	/**
	 * Initializes the LibraryView with DOM elements, library model, and HTML handler.
	 */
	constructor() {
		/** @type {HTMLElement} */
		this.container = document.getElementById("libraryData");

		/** @type {Library} */
		this.library = new Library();

		/** @type {HTMLHandler} */
		this.html = new HTMLHandler(this.container);

		/** @type {string[]} */
		this.inputIds = ["isbn", "title", "author", "year"];

		/** @type {HTMLButtonElement} */
		this.addButton = document.getElementById("addBook");

		this._bindEvents();
		this.render();
	}

	/**
	 * Binds event listeners for adding books and deleting books using delegation.
	 * @private
	 */
	_bindEvents() {
		this.addButton.addEventListener("click", () => this._handleAddBook());

		// Event delegation for delete buttons
		this.container.addEventListener("click", (event) =>
			this._handleDeleteClick(event),
		);
	}

	/**
	 * Handles click events on delete buttons via event delegation.
	 * @param {MouseEvent} event - Click event object.
	 * @private
	 */
	_handleDeleteClick(event) {
		const target = event.target;
		if (target.tagName === "BUTTON" && target.dataset.isbn) {
			this.library.removeBook(target.dataset.isbn);
			this._updateLibraryList();
			this._updateInfo();
		}
	}

	/**
	 * Handles adding a book from form input to the library.
	 * Updates the UI partially after adding.
	 * @private
	 */
	_handleAddBook() {
		const data = this.html.getFormInput(this.inputIds);

		try {
			const book = Book.fromObject(data);
			const isAdded = this.library.addBook(book);

			if (isAdded) {
				this._addBookToList(book);
				this._updateInfo();
				this._clearForm();
			}
		} catch (e) {
			if (e instanceof Error) console.warn(e.message);
		}
	}

	/**
	 * Clears all input fields in the form.
	 * @private
	 */
	_clearForm() {
		this.inputIds.forEach((id) => {
			const input = document.getElementById(id);
			if (input) input.value = "";
		});
	}

	// ---------- RENDER ----------

	/**
	 * Renders the entire library view including info and book list.
	 */
	render() {
		this.html.clearContainer();
		this._renderInfo();
		this._renderLibrary();
	}

	/**
	 * Returns the titles for the library info section.
	 * @return {string[]} Array containing total books text and list header.
	 * @private
	 */
	_getTitles() {
		const totalBooks = this.library.getTotalBooks();
		const titles = [
			`Всего книг в библиотеке: ${totalBooks}`,
			"Список книг:",
		];
		return titles;
	}

	/**
	 * Renders library information such as total books and list title.
	 * @private
	 */
	_renderInfo() {
		const titles = this._getTitles();
		titles.forEach((item) => {
			this.html.appendToContainer(this.html.createNode("p", item));
		});
	}

	/**
	 * Updates the library info section (used after add/remove).
	 * @private
	 */
	_updateInfo() {
		const paragraphs = this.container.querySelectorAll("p");
		if (paragraphs.length >= 2) {
			const titles = this._getTitles();
			paragraphs[0].textContent = titles[0];
			paragraphs[1].textContent = titles[1];
		}
	}

	/**
	 * Renders the full library list of books.
	 * @private
	 */
	_renderLibrary() {
		const books = this.library.getAllBooks();
		if (books.length === 0) return;

		const libraryList = this.html.createNode("ol");
		books.forEach((book) => {
			libraryList.appendChild(this._renderBookRecord(book));
		});

		this.html.appendToContainer(libraryList);
	}

	/**
	 * Adds a single book to the existing list without full re-render.
	 * @param {Book} book - Book to add.
	 * @private
	 */
	_addBookToList(book) {
		let libraryList = this.container.querySelector("ol");
		if (!libraryList) {
			libraryList = this.html.createNode("ol");
			this.html.appendToContainer(libraryList);
		}
		libraryList.appendChild(this._renderBookRecord(book));
	}

	/**
	 * Re-renders the entire library list (used after deletion).
	 * @private
	 */
	_updateLibraryList() {
		const libraryList = this.container.querySelector("ol");
		if (libraryList) libraryList.remove();
		this._renderLibrary();
	}

	/**
	 * Renders a single book as a list item with delete button.
	 * @param {Book} book - Book to render.
	 * @return {HTMLElement} The rendered <li> element.
	 * @private
	 */
	_renderBookRecord(book) {
		const bookRecord = this.html.createNode("li", book.toString());
		const deleteBtn = this.html.createButton("Delete", () => {});
		deleteBtn.dataset.isbn = book.isbn;
		bookRecord.appendChild(deleteBtn);
		return bookRecord;
	}
}

export default LibraryView;
