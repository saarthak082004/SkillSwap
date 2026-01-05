import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

import AOS from 'aos';                // <-- AOS import
import 'aos/dist/aos.css';            // <-- AOS CSS import
AOS.init();                           // <-- AOS init

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();
