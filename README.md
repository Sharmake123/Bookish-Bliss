# Bookish Bliss 📚

> A modern, full-stack MERN e-commerce application for book lovers.

![Bookish Bliss Homepage](screenshots/homepage.png)

## 🚀 Overview

**Bookish Bliss** is a premium e-commerce platform designed to provide a seamless book-buying experience. Built with the MERN stack (MongoDB, Express, React, Node.js), it features a robust **Admin Portal** for managing inventory and users, secure authentication, and a responsive, aesthetically pleasing user interface.

## ✨ Features

### 👤 User Features
-   **Browse Books**: Explore a vast collection of books with detailed descriptions and pricing.
-   **User Authentication**: Secure signup and login functionality.
-   **Responsive Design**: Optimized for both desktop and mobile devices.

### 🛡️ Admin Portal
-   **Dashboard**: Centralized hub for managing the system.
-   **User Management**: View and delete registered users.
-   **Book Management**: Full CRUD (Create, Read, Update, Delete) operations for the book inventory.
-   **Secure Access**: Protected routes and role-based access control.

## 🛠️ Tech Stack

-   **Frontend**: React, Vite, Bootstrap, React Router, Axios
-   **Backend**: Node.js, Express.js
-   **Database**: MongoDB
-   **Authentication**: JWT (JSON Web Tokens), Bcrypt

## 📦 Installation & Setup

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/bookish-bliss.git
    cd bookish-bliss
    ```

2.  **Server Setup**
    ```bash
    cd Server
    npm install
    # Create a .env file with MONGO_URL, PORT, and SECRET
    npm start
    ```

3.  **Client Setup**
    ```bash
    cd client
    npm install
    npm run dev
    ```

4.  **Admin Setup**
    -   Run the seed script to create the initial admin user:
        ```bash
        cd Server
        node seedAdmin.js
        ```
    -   Login at `/admin` with credentials: `admin` / `adminpassword`

## 📝 License

This project is licensed under the ISC License.