
const bookForm = document.getElementById("bookForm");
const bookList = document.getElementById("bookList");
const searchInput = document.getElementById("searchInput");

let books = [];

// Add Book
bookForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("bookId").value.trim();
    const title = document.getElementById("bookTitle").value.trim();
    const author = document.getElementById("author").value.trim();
    const quantity = Number(document.getElementById("quantity").value);

    // Duplicate ID validation
    const exists = books.some(function(book) {
        return book.id.toLowerCase() === id.toLowerCase();
    });

    if (exists) {
        alert("This Book ID already exists!");
        return;
    }

    if (!id || !title || !author || quantity < 1) {
        alert("Please enter valid information!");
        return;
    }

    books.push({ id, title, author, quantity });

    displayBooks(books);
    bookForm.reset();

    alert("Book added successfully!");
});

// Display Books
function displayBooks(data) {
    bookList.innerHTML = "";

    if (data.length === 0) {
        bookList.innerHTML = "<p>No books found.</p>";
        return;
    }

    data.forEach(function(book) {
        bookList.innerHTML += `
            <div class="book-item">
                <div>
                    <strong>${book.title}</strong><br>
                    ID: ${book.id}<br>
                    Author: ${book.author}<br>
                    Quantity: ${book.quantity}
                </div>

                <div>
                    <button onclick="editBook('${book.id}')">Edit</button>
                    <button onclick="deleteBook('${book.id}')">Delete</button>
                </div>
            </div>
        `;
    });
}

// Search Books
searchInput.addEventListener("input", function() {
    const search = searchInput.value.toLowerCase();

    const filteredBooks = books.filter(function(book) {
        return book.title.toLowerCase().includes(search);
    });

    displayBooks(filteredBooks);
});

// Edit Book
function editBook(id) {
    const book = books.find(function(book) {
        return book.id === id;
    });

    if (!book) return;

    const newTitle = prompt("Enter new book title:", book.title);
    if (newTitle === null) return;

    const newAuthor = prompt("Enter new author name:", book.author);
    if (newAuthor === null) return;

    const newQuantity = prompt("Enter new quantity:", book.quantity);
    if (newQuantity === null) return;

    if (!newTitle.trim() || !newAuthor.trim() ||
        !Number.isInteger(Number(newQuantity)) ||
        Number(newQuantity) < 1) {
        alert("Invalid information!");
        return;
    }

    book.title = newTitle.trim();
    book.author = newAuthor.trim();
    book.quantity = Number(newQuantity);

    displayBooks(books);
    alert("Book updated successfully!");
}

// Delete Book
function deleteBook(id) {
    const confirmDelete = confirm("Are you sure you want to delete this book?");

    if (!confirmDelete) return;

    books = books.filter(function(book) {
        return book.id !== id;
    });

    displayBooks(books);
    alert("Book deleted successfully!");
}
