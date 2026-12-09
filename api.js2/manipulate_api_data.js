
const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function testAPI() {
    const response = await fetch(API_URL);

    console.log("Status:", response.status);
    console.log("Content type:", response.headers.get("content-type"));

    const text = await response.text();

    console.log("First 200 characters:", text.substring(0, 200));
}

testAPI();


async function getBooks() {

    try {

        // Fetch all books and authors
        const response = await fetch(API_URL);
        const data = await response.json();

        const books = data.books;
        const authors = data.authors;

        // 1. Filter Fantasy books
        const fantasyBooks = books.filter(book => book.genre === "Fantasy");

        console.log("1. Fantasy Books:", fantasyBooks);


        // 2. Sort books by rating (highest first)
        const sortedBooks = [...books].sort((a, b) => b.rating - a.rating);

        console.log("2. Books by Rating:", sortedBooks);


        // 3. Find first book published before 1950
        const oldBook = books.find(book => book.year < 1950);

        console.log("3. Book before 1950:", oldBook);


        // 4. Calculate average pages
        const totalPages = books.reduce((total, book) => total + book.pages, 0);

        const averagePages = (totalPages / books.length).toFixed(1);

        console.log("4. Average Pages:", averagePages);


        // 5. Add authorName to each book
        const booksWithAuthors = books.map(book => {

            const author = authors.find(a => a.id === book.authorId);

            return {
                ...book,
                authorName: author ? author.name : "Unknown"
            };

        });

        console.log("5. Books with Authors:", booksWithAuthors);


        // 6. Fetch author ID 6 and find their books
        const authorResponse = await fetch(API_URL);
        const authorData = await authorResponse.json();

        const author = authorData.authors.find(a => a.id === 6);

        const authorBooks = books.filter(book => book.authorId === 6);

        console.log("6. Author:", author.name);
        console.log("Books written:", authorBooks.map(book => book.title));


        // 7. Find loans for member ID 1
        const loans = data.loans.filter(loan => loan.memberId === 1);

        console.log("7. Number of books borrowed:", loans.length);

    }

    catch (error) {

        console.log("Error:", error);

    }

}

getBooks();

