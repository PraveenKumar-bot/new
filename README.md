
# React Vite Post App

A simple, modern React application that fetches posts from the JSONPlaceholder API, with search functionality.

## Features
- **Data Fetching**: Loads posts from an external API.
- **Real-time Search**: Filter posts by title instantly.
- **Responsive Design**: Clean grid layout for posts.
- **Feedback States**: Includes loading spinners and error messages.

## Project Structure
```
src/
├── components/   # UI Components (PostList, SearchInput, etc.)
├── services/     # API integration (api.js)
├── App.jsx       # Main application logic
└── main.jsx      # Entry point
```

## Setup Instructions

1.  **Clone the repository** (if applicable) or navigate to the folder.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Setup Environment**:
    The `.env` file is already configured with the API URL:
    ```
    VITE_API_BASE_URL=https://jsonplaceholder.typicode.com
    ```

## Development Commands

- **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:5173](http://localhost:5173) to view it.

- **Build for Production**:
    ```bash
    npm run build
    ```
    Generates a `dist/` folder with optimized assets.

- **Preview Production Build**:
    ```bash
    npm run preview
    ```

## Build Process
The build command minifies code and hashes filenames for caching (e.g., `assets/index-xxxx.js`). The `dist/` folder is self-contained and ready for static hosting.
