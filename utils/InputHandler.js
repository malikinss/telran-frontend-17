// ./src/utils/InputHandler.js

const DEFAULT_CONFIG = {
	fieldsCount: 4,
	exitCommand: "exit",
	promptMessage: "Enter data in format: isbn,title,author,year",
};

/**
 * Handles user input, parsing, and validation for book data.
 */
class InputHandler {
	/**
	 * @param {Object} [config]
	 * @param {number} [config.fieldsCount]
	 * @param {string} [config.exitCommand]
	 * @param {string} [config.promptMessage]
	 */
	constructor(config = {}) {
		/** @type {number} */
		this.fieldsCount = config.fieldsCount || DEFAULT_CONFIG.fieldsCount;

		/** @type {string} */
		this.exitCommand = config.exitCommand || DEFAULT_CONFIG.exitCommand;

		/** @type {string} */
		this.promptMessage =
			config.promptMessage || DEFAULT_CONFIG.promptMessage;
	}

	/**
	 * Prompts the user until valid input or exit command is received.
	 * @returns {string[] | null}
	 */
	getInputData() {
		while (true) {
			const input = this._requestInput();

			if (this._isExit(input)) {
				console.log("Input process terminated.");
				return null;
			}

			const parsed = this._parse(input);

			if (this._isValid(parsed)) {
				return parsed;
			}

			console.warn(
				`Invalid input. Expected format: ${this.promptMessage}`,
			);
		}
	}

	/**
	 * Requests raw input from the user.
	 * @return {string|null}
	 * @private
	 */
	_requestInput() {
		return prompt(
			`${this.promptMessage}. Type '${this.exitCommand}' to exit.`,
		);
	}

	/**
	 * Checks if input is an exit command.
	 * @param {string|null} input
	 * @return {boolean}
	 * @private
	 */
	_isExit(input) {
		return !input || input.toLowerCase() === this.exitCommand;
	}

	/**
	 * Parses input string into array.
	 * @param {string} input
	 * @return {string[]}
	 * @private
	 */
	_parse(input) {
		return input.split(",").map((value) => value.trim());
	}

	/**
	 * Validates parsed input.
	 * @param {string[]} parts
	 * @return {boolean}
	 * @private
	 */
	_isValid(parts) {
		return (
			parts.length === this.fieldsCount &&
			parts.every((part) => part.length > 0)
		);
	}
}

export default InputHandler;
