import 'bootstrap/dist/css/bootstrap.css';
import './styles.css';
import { renderNavbar } from './chrome.js';
import { loadTreeData } from './data.js';
import { renderSvg } from './render-svg.js';
import { renderArticles, applyCompareTo } from './render-articles.js';
import { parseDeepLink } from '../../app/lib/deep-link.js';

renderNavbar(document.getElementById('site-nav'), { page: 'index' });

var app = document.getElementById('app');
app.innerHTML =
  '<div class="mvc_tree_wrapper_scroll">' +
    '<div class="mvc_tree_wrapper" id="tree-mount"></div>' +
  '</div>' +
  '<br>' +
  '<div class="container" id="articles"></div>';

var data = loadTreeData();
renderSvg(document.getElementById('tree-mount'), data);
renderArticles(document.getElementById('articles'), data);

var deepLink = parseDeepLink(window.location);
if (deepLink.id) {
  var panel = document.getElementById(deepLink.id);
  if (panel && typeof panel.scrollIntoView === 'function') {
    panel.scrollIntoView();
  }
  if (deepLink.compareTo) {
    applyCompareTo(panel, deepLink.compareTo);
  }
}
