import 'bootstrap/dist/css/bootstrap.css';
import './styles.css';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('app')).render(createElement(App));
