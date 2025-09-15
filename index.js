// ===== Data (given) =====
const bookStore = {
  name: 'Flatbooks Technical Books',
  books: [
    {
      id: 1,
      title: 'Eloquent JavaScript: A Modern Introduction to Programming',
      author: 'Marjin Haverbeke',
      imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/51IKycqTPUL._SX218_BO1,204,203,200_QL40_FMwebp_.jpg',
    },
    {
      id: 2,
      title: 'JavaScript & JQuery: Interactive Front-End Web Development',
      author: 'Jon Duckett',
      imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/31SRWF+LkKL._SX398_BO1,204,203,200_.jpg',
    },
    {
      id: 3,
      title: 'JavaScript: The Good Parts',
      author: 'Douglas Crockford',
      imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/5131OWtQRaL._SX218_BO1,204,203,200_QL40_FMwebp_.jpg',
    },
    {
      id: 4,
      title: 'JavaScript: The Definitive Guide',
      author: 'David Flanagan',
      imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/51wijnc-Y8L._SX379_BO1,204,203,200_.jpg',
    },
    {
      id: 5,
      title: 'You Don’t Know JS',
      author: 'Kyle Simpson',
      imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/41T5H8u7fUL._SX331_BO1,204,203,200_.jpg',
    },
    {
      id: 6,
      title: 'Cracking the Coding Interview',
      author: 'Gayle Laakmann McDowell',
      imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/41oYsXjLvZL._SY344_BO1,204,203,200_.jpg',
    },
  ],
};

// ===== 1) Update header text (test looks for id="header") =====
const bookStoreTitle = document.getElementById('header');
bookStoreTitle.textContent = bookStore.name;

// ===== 2) Get the list parent =====
const bookList = document.getElementById('book-list');

// ===== 3) Bonus: remove placeholder if present =====
const placeholder = document.getElementById('delete-this');
if (placeholder) placeholder.remove();

// ===== 4) Render each book: create → fill → assemble → append =====
bookStore.books.forEach((book) => {
  // create
  const bookContainer = document.createElement('li');
  const bookTitle = document.createElement('h3');
  const bookAuthor = document.createElement('p');
  const bookImage = document.createElement('img');

  // style hook (you had .list-li in CSS)
  bookContainer.classList.add('list-li');

  // fill
  bookTitle.textContent = book.title;   // first test checks title
  bookAuthor.textContent = book.author; // second test checks "Jon Duckett"
  bookImage.src = book.imageUrl;        // third test checks first image URL
  bookImage.alt = `${book.title} cover`;

  // assemble
  bookContainer.append(bookTitle, bookAuthor, bookImage);

  // append to page
  bookList.appendChild(bookContainer);
});
