# 🌐 Postaway — Social Media REST API

A **Node.js + Express RESTful API** project built using a clean, modular **MVC-like architecture**.
This backend-only application powers a **social media platform** where users can register, log in, create posts, upload images, like content, and leave comments — all through secure and well-structured API endpoints.

---

## 🚀 Features

### 👤 User Management

- Register and log in securely with **JWT-based authentication**.
- Passwords encrypted using **bcrypt**.
- Middleware-based **input validation** and authorization.

### 📝 Posts

- Create and manage posts with captions and images.
- Upload files using **Multer**.
- Retrieve posts efficiently through RESTful endpoints.

### 💬 Comments

- Add comments to any post.
- Nested comment support for interactive discussions.

### ❤️ Likes

- Like or unlike posts and comments.
- Each like action recorded and count maintained separately.

### 🧩 Additional Features

- Centralized error handling using custom `ApplicationError` class.
- Request and error logging using **Winston** logger.
- **Swagger UI** integrated for auto-generated API documentation.
- Custom **CORS** middleware for cross-origin support.
- Modular structure for scalability and easy debugging.

---

## 🧱 Folder Structure

```
MINI-PROJECT-POSTAWAY/
├── Product_Requirement_Document/
├── src/
│   ├── errorHandling/
│   │   └── applicationError.js
│   ├── features/
│   │   ├── comment/
│   │   │   ├── comment.controller.js
│   │   │   ├── comment.model.js
│   │   │   └── comment.route.js
│   │   ├── like/
│   │   │   ├── like.controller.js
│   │   │   ├── like.model.js
│   │   │   └── like.route.js
│   │   ├── post/
│   │   │   ├── post.controller.js
│   │   │   ├── post.model.js
│   │   │   └── post.route.js
│   │   └── user/
│   │       ├── user.controller.js
│   │       ├── user.model.js
│   │       └── user.route.js
│   ├── middleware/
│   │   ├── authJwt.middleware.js
│   │   ├── fileUpload.middleware.js
│   │   ├── logger.middleware.js
│   │   └── validation.middleware.js
├── uploads/                        # Uploaded images
├── .env                            # Environment variables
├── APIList.txt                     # API endpoints summary
├── log.txt / logs.txt              # Request logs
├── package.json                    # Project metadata and dependencies
├── server.js                       # Main application entry point
└── README.md                       # You’re reading it!
```

---

## ⚙️ Tech Stack

| Layer                     | Technology        |
| ------------------------- | ----------------- |
| **Runtime**               | Node.js           |
| **Framework**             | Express.js        |
| **Authentication**        | JWT + bcrypt      |
| **Documentation**         | Swagger UI        |
| **Logging**               | Winston           |
| **Validation**            | express-validator |
| **File Upload**           | Multer            |
| **Environment Variables** | dotenv            |
| **Development Tool**      | nodemon           |

---

## 🧩 API Endpoints Overview

| Resource    | Method | Endpoint                     | Description           |
| ----------- | ------ | ---------------------------- | --------------------- |
| **User**    | POST   | `/api/users/register`        | Register new user     |
|             | POST   | `/api/users/login`           | Log in and get token  |
| **Post**    | GET    | `/api/posts`                 | Get all posts         |
|             | POST   | `/api/posts`                 | Create a new post     |
| **Comment** | POST   | `/api/comments/post/:postId` | Add comment to a post |
| **Like**    | POST   | `/api/likes/:postId`         | Like or unlike a post |

_For full documentation, visit:_
👉 `http://localhost:<PORT>/api-docs`

---

## 🧰 Setup and Installation

### Prerequisites

- Node.js v16 or higher
- npm or yarn package manager

### Installation Steps

```bash
# Clone the repository
git clone https://github.com/<your-username>/postaway-social-api.git

# Move into the project directory
cd postaway-social-api

# Install dependencies
npm install
```

### Run the Server

```bash
# Start the development server
npm start
```

Once running, visit:
👉 `http://localhost:6969/api-docs`
to explore your APIs with Swagger UI.

---

## 🔑 Environment Variables

Create a `.env` file in your root directory and configure:

```
PORT=6969
JWT_SECRET=your_secret_key_here
```

---

## 🧭 Highlights of Architecture

- **Separation of Concerns:** Each feature (user, post, comment, like) has its own controller, model, and router.
- **Middleware-Driven Logic:** Validation, logging, and auth implemented at middleware level.
- **Error-Resilient:** All exceptions handled gracefully at the application level.
- **Extensible:** Adding new features is as simple as adding another folder under `src/features/`.

---

## 🧭 Future Enhancements

- Integrate MongoDB or PostgreSQL for persistent storage.
- Add pagination and infinite scroll for posts.
- Include notification and follow systems.
- Implement rate limiting and request throttling for security.

---

## 👨‍💻 Author

**Kanishka Singh**
💌 [LinkedIn](https://www.linkedin.com/in/kanishka-singh-14291157/) | 🧑‍💻 [GitHub](https://github.com/kanishk-469)

---

💡 _“Code, Commit, and Connect — The digital way to socialize.”_
