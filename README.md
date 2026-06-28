# Library Management System (Backend API)

A secure, modular RESTful API built with Node.js, Express, and MongoDB to manage library books, user memberships, and borrowing transactions with role-based permissions.

## 🚀 Features
- **Secure Authentication:** User registration and login utilizing JWT tokens and custom-hashed passwords via `bcryptjs`.
- **Role-Based Access Control (RBAC):** Distinct permissions enforced across `member` and `librarian` roles.
- **Book Management:** Full CRUD operations managed strictly by authenticated Librarians.
- **Transactional Borrowing System:** Real-time stock updates tracking book borrowing, structural availability, and returns.
- **Robust Input Validation:** Standardized request filtering handled via `express-validator` middleware blocks.

---

## 📁 Project Structure
libraryproject/
├── config/
│   └── config.js
├── controllers/
│   ├── authControllers.js
│   ├── bookControllers.js
│   ├── borrowController.js
│   └── memberControllers.js
├── middleware/
│   ├── authMiddleware.js
│   └── errorMiddleware.js
├── models/
│   ├── Book.js
│   ├── Borrow.js
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   ├── bookRoutes.js
│   └── memberRoutes.js
├── validator/
│   └── validationRules.js
├── .env
├── .gitignore
├── package.json
├── requests.http       
├── README.md          
└── server.js

🛠️ Installation & Setup
Clone the repository:

Bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd libraryproject
Install dependencies:

Bash
npm install
Configure Environment Variables:
Create a .env file in the root directory and append the following keys:

Code snippet
PORT=5000
MONGO_URL="YOUR_MONGODB_CONNECTION_STRING"
JWT_SECRET="YOUR_SUPER_SECRET_TOKEN_KEY"
Run the Application:

Bash
# Start production server
npm start

# Start development server with nodemon
npm run dev



💡 Tip: To make it incredibly easy for them, create a file named .env.example in your root folder and commit it to GitHub. Leave the values blank or as placeholders like this:

Code snippet
PORT=5000
DATABASE_URL=your_mongodb_connection_string_here
JWT_SECRET=your_jwt_secret_here

## 📋 API Endpoint Documentation

### 🔐 Authentication (Public Access)

#### 1. Register a Member
*   **Method:** `POST`
*   **URL:** `/api/auth/register`
*   **Auth Required:** None
*   **Description:** Registers a new member account.
*   **Request Body (JSON):**
    ```json
    {
      "name": "John Doe",
      "email": "johndoe@example.com",
      "password": "secure123"
    }
    ```
*   **Response (`201 Created`):**
    ```json
    {
        "success": true,
        "message": "User registered successfully",
        "data": {
            "id": "<MEMBER_ID>",
            "name": "John Doe",
            "email": "johndoe@example.com",
            "role": "member"
        }
    }
    ```

#### 2. Login
*   **Method:** `POST`
*   **URL:** `/api/auth/login`
*   **Auth Required:** None
*   **Description:** Validates user credentials and returns a signed JWT token.
*   **Request Body (JSON):**
    ```json
    {
      "email": "johndoe@example.com",
      "password": "secure123"
    }
    ```
*   **Response (`200 OK`):**
    ```json
    {
        "success": true,
        "token": "<JWT_TOKEN>",
        "user": {
            "id": "<MEMBER_ID>",
            "name": "John Doe",
            "email": "johndoe@example.com",
            "role": "member"
        }
    }
    ```

---

### 📚 Book Management

#### 1. Add Book
*   **Method:** `POST`
*   **URL:** `/api/books`
*   **Auth Required:** Librarian Only
*   **Description:** Add a new book to the library inventory.
*   **Request Body (JSON):**
    ```json
    {
      "title": "Introduction to Node.js",
      "author": "Jane Smith",
      "isbn": "978-3-16-148410-0",
      "category": "Programming",
      "quantity": 5
    }
    ```
*   **Response (`201 Created`):**
    ```json
    {
        "success": true,
        "data": {
            "title": "Introduction to Node.js",
            "author": "Jane Smith",
            "isbn": "978-3-16-148410-0",
            "category": "Programming",
            "quantity": 5,
            "availableQuantity": 5,
            "_id": "<BOOK_ID>",
            "createdAt": "2026-06-28T09:18:59.037Z",
            "updatedAt": "2026-06-28T09:18:59.037Z",
            "__v": 0
        }
    }
    ```

#### 2. Get All Books
*   **Method:** `GET`
*   **URL:** `/api/books`
*   **Auth Required:** Any Authenticated User
*   **Description:** Fetch all available library books.
*   **Response (`200 OK`):**
    ```json
    {
        "success": true,
        "count": 1,
        "data": [
            {
                "_id": "<BOOK_ID>",
                "title": "Introduction to Node.js",
                "author": "Jane Smith",
                "isbn": "978-3-16-148410-0",
                "category": "Programming",
                "quantity": 5,
                "availableQuantity": 5,
                "createdAt": "2026-06-28T09:18:59.037Z",
                "updatedAt": "2026-06-28T09:18:59.037Z",
                "__v": 0
            }
        ]
    }
    ```

#### 3. Get Book Details
*   **Method:** `GET`
*   **URL:** `/api/books/:id`
*   **Auth Required:** Any Authenticated User
*   **Description:** Fetch details of a specific book by its ID.
*   **Response (`200 OK`):**
    ```json
    {
        "success": true,
        "data": {
            "_id": "<BOOK_ID>",
            "title": "Introduction to Node.js",
            "author": "Jane Smith",
            "isbn": "978-3-16-148410-0",
            "category": "Programming",
            "quantity": 5,
            "availableQuantity": 5,
            "createdAt": "2026-06-28T09:18:59.037Z",
            "updatedAt": "2026-06-28T09:18:59.037Z",
            "__v": 0
        }
    }
    ```

#### 4. Update Book
*   **Method:** `PUT`
*   **URL:** `/api/books/:id`
*   **Auth Required:** Librarian Only
*   **Description:** Modify an existing book's information.
*   **Request Body (JSON):**
    ```json
    {
      "title": "Advanced Node.js Architecture",
      "quantity": 7
    }
    ```
*   **Response (`200 OK`):**
    ```json
    {
        "success": true,
        "data": {
            "_id": "<BOOK_ID>",
            "title": "Advanced Node.js Architecture",
            "author": "Jane Smith",
            "isbn": "978-3-16-148410-0",
            "category": "Programming",
            "quantity": 7,
            "availableQuantity": 7,
            "createdAt": "2026-06-28T09:18:59.037Z",
            "updatedAt": "2026-06-28T09:24:22.048Z",
            "__v": 0
        }
    }
    ```

#### 5. Delete Book
*   **Method:** `DELETE`
*   **URL:** `/api/books/:id`
*   **Auth Required:** Librarian Only
*   **Description:** Remove a book completely from the library database.
*   **Response (`200 OK`):**
    ```json
    {
        "success": true,
        "message": "Book removed successfully"
    }
    ```

---

### 🔄 Borrowing & Transactions (Member Only)

#### 1. Borrow a Book
*   **Method:** `POST`
*   **URL:** `/api/books/:id/borrow`
*   **Auth Required:** Member Only
*   **Description:** Borrows a book and automatically decrements its available quantity.
*   **Response (`201 Created`):**
    ```json
    {
        "success": true,
        "message": "Book borrowed successfully",
        "data": {
            "memberId": "<MEMBER_ID>",
            "bookId": "<BOOK_ID>",
            "borrowDate": "2026-06-28T09:34:09.503Z",
            "status": "borrowed",
            "_id": "<RECORD_ID>",
            "createdAt": "2026-06-28T09:34:09.505Z",
            "updatedAt": "2026-06-28T09:34:09.505Z",
            "__v": 0
        }
    }
    ```

#### 2. View My Borrowed Books
*   **Method:** `GET`
*   **URL:** `/api/members/me/books`
*   **Auth Required:** Member Only
*   **Description:** Lists all books currently borrowed by the logged-in member.
*   **Response (`200 OK`):**
    ```json
    {
        "success": true,
        "count": 1,
        "data": [
            {
                "_id": "<RECORD_ID>",
                "memberId": "<MEMBER_ID>",
                "bookId": {
                    "_id": "<BOOK_ID>",
                    "title": "Advanced Node.js Architecture",
                    "author": "Jane Smith",
                    "isbn": "978-3-16-148410-0",
                    "category": "Programming",
                    "quantity": 7,
                    "availableQuantity": 6,
                    "createdAt": "2026-06-28T09:18:59.037Z",
                    "updatedAt": "2026-06-28T09:34:09.490Z",
                    "__v": 0
                },
                "borrowDate": "2026-06-28T09:34:09.503Z",
                "status": "borrowed",
                "createdAt": "2026-06-28T09:34:09.505Z",
                "updatedAt": "2026-06-28T09:34:09.505Z",
                "__v": 0
            }
        ]
    }
    ```

#### 3. Return a Book
*   **Method:** `POST`
*   **URL:** `/api/books/:id/return`
*   **Auth Required:** Member Only
*   **Description:** Returns a borrowed book and increments its available quantity back.
*   **Response (`200 OK`):**
    ```json
    {
        "success": true,
        "message": "Book returned successfully",
        "data": {
            "_id": "<RECORD_ID>",
            "memberId": "<MEMBER_ID>",
            "bookId": "<BOOK_ID>",
            "borrowDate": "2026-06-28T09:34:09.503Z",
            "status": "returned",
            "createdAt": "2026-06-28T09:34:09.505Z",
            "updatedAt": "2026-06-28T09:37:15.190Z",
            "__v": 0,
            "returnDate": "2026-06-28T09:37:15.189Z"
        }
    }
    ```

---

### 👥 Member Management (Librarian Only)

#### 1. Get All Registered Members
*   **Method:** `GET`
*   **URL:** `/api/members`
*   **Auth Required:** Librarian Only
*   **Description:** Retrieve a list of all registered library members.
*   **Response (`200 OK`):**
    ```json
    {
        "success": true,
        "count": 1,
        "data": [
            {
                "_id": "<MEMBER_ID>",
                "name": "Jane Member",
                "email": "janemember@example.com",
                "role": "member",
                "createdAt": "2026-06-28T09:30:56.966Z",
                "updatedAt": "2026-06-28T09:30:56.966Z",
                "__v": 0
            }
        ]
    }
    ```

#### 2. Delete a Member Account
*   **Method:** `DELETE`
*   **URL:** `/api/members/:id`
*   **Auth Required:** Librarian Only
*   **Description:** Delete a specific member account from the system.
*   **Response (`200 OK`):**
    ```json
    {
        "success": true,
        "message": "Member removed successfully"
    }
    ```



🔗 Submission Links
Live Deployment URL: https://librarymanagement-u9rh.onrender.com
Github Link: https://github.com/NajiniShaik/librarymanagement
Walkthrough Screen Recording: [Insert Google Drive/Loom Link Here]






























































