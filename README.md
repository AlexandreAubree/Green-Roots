# Green Roots E-commerce

Welcome to Green Roots, a full-stack e-commerce application designed for selling a variety of beautiful trees. This project features a robust RESTful API built with Node.js and Express, and a reactive, modern frontend powered by Svelte.

## ✨ Features

*   **User Authentication**: Secure user sign-up and login system using JSON Web Tokens (JWT) stored in HTTP-only cookies.
*   **Product Catalog**: Browse a wide variety of trees available for purchase.
*   **Shopping Cart**: Add products to a persistent shopping cart, update quantities, and remove items.
*   **Secure API**: The backend includes security measures like XSS protection and middleware for validating requests.
*   **Developer-Friendly**: The codebase includes logging and debugging tools to facilitate development.

## 🛠️ Tech Stack

### Backend (API)

*   **Node.js**: JavaScript runtime environment.
*   **Express.js**: Fast, unopinionated, minimalist web framework for Node.js.
*   **jsonwebtoken**: For generating and verifying JSON Web Tokens.
*   **cookie-parser**: To handle JWTs in HTTP cookies for secure sessions.
*   **bcrypt**: For hashing user passwords securely.
*   **Joi**: For powerful schema description and data validation.
*   **dotenv**: For managing environment variables.

### Frontend (Client)

*   **Svelte**: A radical new approach to building user interfaces.
*   **Svelte Stores**: For reactive state management, especially for the shopping cart.

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Make sure you have Node.js and npm installed on your machine.

sh
npm install npm@latest -g
```

### Installation

1.  **Clone the repository**
    ```sh
    git clone https://github.com/your_username/green-roots.git
    cd green-roots
    ```

2.  **Install Backend Dependencies**
    Navigate to the API directory and install the required packages.
    ```sh
    cd api
    npm install
    ```

3.  **Install Frontend Dependencies**
    Navigate to the client directory and install the required packages.
    ```sh
    cd ../client
    npm install
    ```

### Configuration

The backend requires some environment variables to run correctly.

1.  In the `api` directory, create a `.env` file.
2.  Add the following variables. Be sure to replace the placeholder values with your own secure secrets.

    ```env
    # Server port
    PORT=3000

    # JWT Secret for signing tokens
    JWT_SECRET=your_super_secret_jwt_key
    JWT_EXPIRES_IN=1h

    # Database connection details (if applicable)
    # DB_HOST=localhost
    # DB_USER=root
    # DB_PASSWORD=secret
    # DB_NAME=green_roots
    ```

## 🏃‍♂️ Running the Application

1.  **Start the Backend Server**
    From the `api` directory:
    ```sh
    npm start
    ```

2.  **Start the Frontend Development Server**
    From the `client` directory:
    ```sh
    npm run dev
    ```

Your application should now be running!
*   The frontend is accessible at `http://localhost:5173`.
*   The backend API is running at `http://localhost:3000`.