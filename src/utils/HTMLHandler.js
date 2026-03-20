// ./src/utils/HTMLHandler.js

/**
 * Utility class for building and rendering HTML structures.
 */
class HTMLHandler {
	/**
	 * Creates an instance of HTMLHandler.
	 * @param {HTMLElement} container - Root container for rendering.
	 * @throws {Error} If container is not a valid HTMLElement.
	 */
	constructor(container) {
		/** @type {HTMLElement} */
		this.container = container;

		if (!(container instanceof HTMLElement)) {
			throw new Error("Container must be a valid HTMLElement.");
		}
	}

	/**
	 * Builds a list element (<ol> or <ul>) from given content.
	 * @param {Array<*>} contents - Items to include in the list.
	 * @param {"ol"|"ul"} listType - Type of list.
	 * @return {HTMLOListElement|HTMLUListElement}
	 */
	buildList(contents, listType) {
		const list = this.createNode(listType);

		contents.forEach((item) => {
			list.append(this.createNode("li", String(item)));
		});

		return list;
	}

	/**
	 * Creates a DOM node with optional text content.
	 * @param {keyof HTMLElementTagNameMap} tag - HTML tag name.
	 * @param {string} [content] - Optional text content.
	 * @return {HTMLElement}
	 */
	createNode(tag, content) {
		const node = document.createElement(tag);

		if (content !== undefined) {
			node.textContent = content;
		}

		return node;
	}

	/**
	 * Checks if provided type represents a list.
	 * @param {string} type - Tag/type to check.
	 * @return {boolean}
	 */
	isListType(type) {
		return type === "ol" || type === "ul";
	}

	/**
	 * Renders a structured object into the container.
	 * @param {Object<string, Array<*>>} structure - Rendering schema.
	 *
	 * @example
	 * handler.render({
	 *   p: ["Hello", "World"],
	 *   ol: ["Item 1", "Item 2"]
	 * });
	 */
	render(structure) {
		// Reset container before rendering
		this.container.innerHTML = "";

		Object.entries(structure).forEach(([type, contents]) => {
			if (this.isListType(type)) {
				this.container.appendChild(this.buildList(contents, type));
				return;
			}

			contents.forEach((content) => {
				this.container.appendChild(
					this.createNode(type, String(content)),
				);
			});
		});
	}
}

export default HTMLHandler;
