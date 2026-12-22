import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './App.css';
import { getPageLanguage } from './lang';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App pageLanguage={getPageLanguage(location.pathname)} />
  </React.StrictMode>
);
