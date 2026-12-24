import 'bootstrap/dist/css/bootstrap.css';
import './styles.css';
import { mount } from 'svelte';
import About from './About.svelte';

mount(About, { target: document.getElementById('app') });
