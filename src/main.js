import 'bootstrap/dist/css/bootstrap.css';
import './styles.css';
import { mount } from 'svelte';
import App from './App.svelte';

var target = document.getElementById('app');
target.replaceChildren();
mount(App, { target: target });
