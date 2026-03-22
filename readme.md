# Homework 17 – Library Management System

## Task Definition

Refactor the **Homework 15 library system** to work with an HTML form instead of prompt-based input.

Users should be able to:

1. **Add books** through a form (`bookForm`) with fields:
    - ISBN
    - Title
    - Author
    - Year  
      Clicking **Add book**:
        - Creates a `Book` object and adds it to the `Library`.
        - Updates the displayed book list.
        - Clears the form after successful addition.

2. **Delete books**
    - Each book in the list has a **Delete** button.
    - Clicking it removes the book from the model and from the page.
    - Updates the total count of books.

3. **Enforce unique ISBNs**
    - Attempting to add a book with an existing ISBN shows an `alert`.
    - The duplicate book is not added.

4. **Display information**
    - Two informational lines appear above the list:
        ```
        Всего книг в библиотеке: (number)
        Список книг:
        ```

---

## Description

This project demonstrates a dynamic **library management system** in vanilla JavaScript with modular design:

- `Book` class represents individual books with validation.
- `Library` class stores the collection of books and provides methods to add, remove, and query books.
- `LibraryView` manages the **UI rendering** and interactions with the form and book list.
- `HTMLHandler` provides helper methods for **DOM manipulation**, including creating elements and handling buttons.

All operations are **live in the browser**, no page reloads required.

---

## Purpose

- Practice **DOM manipulation** and **event handling**.
- Implement **form-based data input**.
- Understand **data validation and object-oriented design**.
- Apply **modular JS architecture** with separate models, views, and utilities.
- Manage **dynamic lists and state** in the browser.

---

## Project Structure

```
/
├─ index.html             # Main HTML page with form and library container
├─ src/
│  ├─ homework.js         # Entry point initializing LibraryView
│  ├─ models/
│  │  ├─ Book.js          # Book class with validation
│  │  └─ Library.js       # Library class managing book collection
│  ├─ utils/
│  │  └─ HTMLHandler.js   # Helper for DOM element creation & manipulation
│  └─ view/
│     └─ LibraryView.js   # Handles rendering and UI interaction
└─ README.md
```

---

## How It Works

### 🔹 Adding a Book

1. User fills the form (`ISBN`, `Title`, `Author`, `Year`).
2. Clicks **Add book** button.
3. `LibraryView`:
    - Reads form input via `HTMLHandler`.
    - Creates a `Book` object.
    - Adds it to `Library` if ISBN is unique.
    - Updates the displayed book list.
    - Clears the form fields.

### 🔹 Deleting a Book

1. Each book list item has a **Delete** button.
2. Clicking it:
    - Removes the book from the `Library` model.
    - Updates the list in the DOM.
    - Updates total books count.

### 🔹 Validation

- ISBN, Title, and Author must be non-empty strings.
- Year must be a positive integer.
- Duplicate ISBNs are prevented, alerting the user.

### 🔹 Rendering Logic

- Total books and list header are displayed dynamically.
- The list is **numbered** using `<ol>`.
- UI updates automatically after **add** or **delete** operations.

---

## Output Example

```

Всего книг в библиотеке: 3
Список книг:

1. The Odyssey by Homer (1996) [ISBN: 9780140449136] [Delete]
2. Harry Potter and the Goblet of Fire by J.K. Rowling (2000) [ISBN: 9780439139601] [Delete]
3. To Kill a Mockingbird by Harper Lee (1960) [ISBN: 9780061120084] [Delete]

```

---

## Usage

1. Open `index.html` in a modern browser.
2. Fill the **book form**.
3. Click **Add book** to add the entry.
4. Use **Delete** buttons to remove books.
5. Book count updates automatically.

---

## Dependencies

- HTML5
- Vanilla JavaScript (ES6 Modules)
- No external libraries required.

---

## Features Implemented

- Dynamic library management without page reloads.
- Form validation with **error handling**.
- Real-time UI update for **add** and **delete** operations.
- Unique ISBN enforcement.
- Modular architecture:
    - Models: `Book`, `Library`
    - View: `LibraryView`
    - Utility: `HTMLHandler`

---

## Project Status

✅ Completed

- Fully functional **form-based library**.
- Clean, modular, maintainable code.
- Supports **add, delete, unique ISBN check, and live DOM rendering**.

---

## License

MIT License

---

## Conclusion

This homework demonstrates:

- Handling **dynamic forms** with JavaScript.
- Updating the **DOM in real-time**.
- Creating a **modular object-oriented architecture** in a small project.
- Practicing **data validation and error handling** in the browser.

It’s a solid foundation for more advanced projects like:

- Persistent library storage (localStorage / backend API)
- Interactive filtering and searching
- Drag-and-drop book management

---

Made with ❤️ and **HTML + JavaScript** by **Sam-Shepsel Malikin 🎓**
