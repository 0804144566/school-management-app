// index.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';

// Find the root element in the HTML where the React app will be mounted.
const rootElement = document.getElementById('root');

// Ensure the root element exists before attempting to render.
if (!rootElement) {
  throw new Error("Could not find root element to mount the React application.");
}

// Create a React root using the createRoot API (React 18+).
const root = ReactDOM.createRoot(rootElement);

// Render the main App component within React's Strict Mode.
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);