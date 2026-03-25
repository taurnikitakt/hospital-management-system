import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// This is the starting point of our React app
// It renders the App component inside the <div id="root"> in index.html
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
