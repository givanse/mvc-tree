import 'bootstrap/dist/css/bootstrap.css';
import './styles.css';
import { mount } from 'svelte';
import About from './About.svelte';

var target = document.getElementById('app');
target.replaceChildren();
mount(About, { target: target });
