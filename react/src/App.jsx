import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import MvcTreeSvg from './components/MvcTreeSvg.jsx';
import ArticlePanel from './components/ArticlePanel.jsx';
import { loadTreeData } from './lib/data.js';

const data = loadTreeData();

export default function App() {
  useEffect(function() {
    if (!window.location.hash) {
      return;
    }
    var panel = document.getElementById(window.location.hash.slice(1));
    if (panel && typeof panel.scrollIntoView === 'function') {
      panel.scrollIntoView();
    }
  }, []);

  return (
    <>
      <Navbar page="index" />
      <div className="mvc_tree_wrapper_scroll">
        <div className="mvc_tree_wrapper">
          <MvcTreeSvg data={data} />
        </div>
      </div>
      <br />
      <div className="container">
        {data.gridNodes.map(function(node) {
          return <ArticlePanel key={node.id} node={node} dpatterns={data.dpatterns} />;
        })}
      </div>
    </>
  );
}
