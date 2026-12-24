import 'bootstrap/dist/css/bootstrap.css';
import './styles.css';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import About from './About.jsx';

createRoot(document.getElementById('app')).render(createElement(About));
