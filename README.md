# Full-Stack Product Viewer

A full-stack web application that fetches and displays products from the [FakeStore API](https://fakestoreapi.com/). Built with **React + Vite** on the frontend and **Express.js** on the backend.

## Project Structure

```
├── F/          → Frontend (React + Vite)
├── B/          → Backend  (Express.js)
└── README.md
```

## Tech Stack

| Layer    | Technology             |
| -------- | ---------------------- |
| Frontend | React 19, Vite 7, Axios |
| Backend  | Express 5, Axios, CORS |
| API      | [FakeStore API](https://fakestoreapi.com/) |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/Priyanshu-Upadhyay-27/Web-Dev-.git
cd Web-Dev-
```

### 2. Start the Backend

```bash
cd B
npm install
node server.js
```

The backend server will start on `http://localhost:3000`.

### 3. Start the Frontend

```bash
cd F
npm install
npm run dev
```

The frontend dev server will start on `http://localhost:5173`.

### 4. View the App

Open `http://localhost:5173` in your browser. The app will fetch product data from the backend and display product titles and images.

## API Endpoint

| Method | Route            | Description                        |
| ------ | ---------------- | ---------------------------------- |
| GET    | `/api/products`  | Returns all products from FakeStore API |

## License

This project is for learning purposes.
