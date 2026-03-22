// ./src/utils/HTMLHandler.js

/**
 * Utility class for creating and manipulating HTML elements.
 */
class HTMLHandler {
	/**
	 * Initializes the HTMLHandler with a container element.
	 *
	 * @param {HTMLElement} container - The container element to attach nodes.
	 * @throws {TypeError} If container is not a valid HTMLElement.
	 */
	constructor(container) {
		if (!(container instanceof HTMLElement)) {
			throw new TypeError("Container must be a valid HTMLElement.");
		}

		/** @type {HTMLElement} */
		this.container = container;
	}

	/**
	 * Creates an HTML element with optional text content.
	 *
	 * @param {string} tag - The HTML tag name.
	 * @param {string} [content] - Optional text content.
	 * @return {HTMLElement} Created element.
	 */
	createNode(tag, content) {
		const node = document.createElement(tag);
		if (content !== undefined) node.textContent = content;
		return node;
	}

	/**
	 * Checks if a tag is a list type (ul or ol).
	 *
	 * @param {string} tag - Tag name to check.
	 * @return {boolean} True if tag is 'ul' or 'ol'.
	 */
	isListType(tag) {
		return tag === "ol" || tag === "ul";
	}

	/**
	 * Builds a list element with given contents and list type.
	 * Adds a delete button to each list item.
	 *
	 * @param {Array<string|number>} contents - Array of list items.
	 * @param {'ul'|'ol'} listType - Type of the list.
	 * @return {HTMLElement} The list element.
	 */
	buildList(contents, listType) {
		if (!this.isListType(listType)) {
			throw new TypeError("listType must be 'ul' or 'ol'.");
		}

		const list = this.createNode(listType);

		contents.forEach((item) => {
			const li = this.createNode("li", String(item));

			// Create delete button inside li
			const delBtn = this.createButton("Delete", () => li.remove());

			li.appendChild(delBtn);
			list.appendChild(li);
		});

		return list;
	}

	/**
	 * Creates a button element with a click handler.
	 *
	 * @param {string} text - Button label.
	 * @param {(event: MouseEvent) => void} action - Click handler.
	 * @return {HTMLButtonElement} Created button.
	 */
	createButton(text, action) {
		const btn = /** @type {HTMLButtonElement} */ (
			this.createNode("button", text)
		);
		btn.addEventListener("click", action);
		return btn;
	}

	/**
	 * Gets the trimmed value of an input by ID.
	 *
	 * @param {string} id - Input element ID.
	 * @return {string} Input value.
	 * @throws {Error} If input element is not found.
	 */
	getInput(id) {
		const input = document.getElementById(id);
		if (!input) {
			throw new Error(`Input element with id '${id}' not found.`);
		}
		return input.value.trim();
	}

	/**
	 * Gets the trimmed values of multiple inputs by IDs.
	 *
	 * @param {string[]} inputIds - Array of input IDs.
	 * @return {Object<string, string>} Object mapping IDs to input values.
	 */
	getFormInput(inputIds) {
		return inputIds.reduce((acc, id) => {
			acc[id] = this.getInput(id);
			return acc;
		}, /** @type {Record<string, string>} */ ({}));
	}

	/**
	 * Clears all children of the container element.
	 */
	clearContainer() {
		this.container.innerHTML = "";
	}

	/**
	 * Clears the value of a specific input element by ID.
	 *
	 * @param {string} id - Input element ID.
	 */
	clearInputElement(id) {
		const input = document.getElementById(id);
		if (input) input.value = "";
	}

	/**
	 * Appends a child element to the container.
	 *
	 * @param {HTMLElement} child - Element to append.
	 */
	appendToContainer(child) {
		this.container.appendChild(child);
	}
}

export default HTMLHandler;
