// ./src/utils/HTMLHandler.js

/**
 * Utility class for building and rendering HTML structures with deletion support.
 */
class HTMLHandler {
	/**
	 * @param {HTMLElement} container - Root container for rendering
	 */
	constructor(container) {
		if (!(container instanceof HTMLElement)) {
			throw new Error("Container must be a valid HTMLElement.");
		}

		/** @type {HTMLElement} */
		this.container = container;
	}

	/**
	 * Creates a DOM element with optional text content.
	 * @param {keyof HTMLElementTagNameMap} tag - HTML tag name
	 * @param {string} [content] - Optional text content
	 * @returns {HTMLElement}
	 */
	createNode(tag, content) {
		const node = document.createElement(tag);
		if (content !== undefined) node.textContent = content;
		return node;
	}

	/**
	 * Checks if the tag is a list type
	 * @param {string} tag
	 * @returns {boolean}
	 */
	isListType(tag) {
		return tag === "ol" || tag === "ul";
	}

	/**
	 * Builds a list (<ol> or <ul>) with delete buttons inside <li> elements
	 * @param {Array<*>} contents
	 * @param {"ol"|"ul"} listType
	 * @returns {HTMLOListElement|HTMLUListElement}
	 */
	buildList(contents, listType) {
		const list = this.createNode(listType);

		contents.forEach((item) => {
			const li = this.createNode("li", String(item));

			// Create delete button inside li
			const delBtn = this.createButton("Delete", (e) => {
				e.target.parentElement.remove(); // remove li
			});

			li.appendChild(delBtn);
			list.appendChild(li);
		});

		return list;
	}

	/**
	 * Renders an object structure into the container.
	 * @param {Object<string, Array<*>>} structure
	 */
	render(structure) {
		this.container.innerHTML = "";

		Object.entries(structure).forEach(([tag, items]) => {
			if (this.isListType(tag)) {
				this.container.appendChild(this.buildList(items, tag));
				return;
			}

			items.forEach((item) => {
				this.container.appendChild(this.createNode(tag, String(item)));
			});
		});
	}

	/**
	 * Creates a button element with click action
	 * @param {string} text
	 * @param {Function} action
	 * @returns {HTMLButtonElement}
	 */
	createButton(text, action) {
		const btn = this.createNode("button", text);
		btn.onclick = (e) => action(e); // arrow function preserves context
		return btn;
	}
}

export default HTMLHandler;
