import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import OverlayDrawer from './components/OverlayDrawer.jsx';
import MvcTreeSvg from './components/MvcTreeSvg.jsx';
import ArticlePanel from './components/ArticlePanel.jsx';
import { loadTreeData } from './lib/data.js';
import { CHECKBOXES_LIST, initialOverlayChecked } from './lib/overlays.js';

const data = loadTreeData();

export default function App() {
  const [overlays, setOverlays] = useState(function() {
    return { overlayChecked: initialOverlayChecked(), masterChecked: false };
  });

  function toggleOverlay(overlayClassName) {
    setOverlays(function(prev) {
      return {
        overlayChecked: Object.assign({}, prev.overlayChecked, {
          [overlayClassName]: !prev.overlayChecked[overlayClassName]
        }),
        masterChecked: false
      };
    });
  }

  function toggleMaster() {
    setOverlays(function(prev) {
      var masterChecked = !prev.masterChecked;
      var overlayChecked = Object.assign({}, prev.overlayChecked);
      CHECKBOXES_LIST.forEach(function(item) {
        overlayChecked[item.overlayClassName] = masterChecked;
      });
      return { overlayChecked: overlayChecked, masterChecked: masterChecked };
    });
  }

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
      <OverlayDrawer
        overlayChecked={overlays.overlayChecked}
        masterChecked={overlays.masterChecked}
        onToggle={toggleOverlay}
        onToggleMaster={toggleMaster}
      />
      <div className="mvc_tree_wrapper_scroll">
        <div className="mvc_tree_wrapper">
          <MvcTreeSvg data={data} overlayChecked={overlays.overlayChecked} />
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
