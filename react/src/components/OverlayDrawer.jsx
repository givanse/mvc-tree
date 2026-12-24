import { useState } from 'react';
import { CHECKBOXES_LIST } from '../lib/overlays.js';

function checkboxClass(checked) {
  return checked ? 'overlay_checkbox checked' : 'overlay_checkbox';
}

export default function OverlayDrawer({ overlayChecked, masterChecked, onToggle, onToggleMaster }) {
  const [shown, setShown] = useState(true);

  function toggleDrawer() {
    setShown(!shown);
  }

  return (
    <section className={shown ? 'tabbed_drawer is-drawer-shown' : 'tabbed_drawer'} itemScope itemType="http://schema.org/SiteNavigationElement">
      <div className="td_tab" onClick={toggleDrawer}>
        <span className="glyphicon glyphicon-option-vertical" aria-hidden="true"></span>
      </div>
      <div className="td_drawer">
        <div className="container_view master_overlay_checkbox" id="overlays">
          <div className={checkboxClass(masterChecked)} data-overlay-master="true" itemScope itemType="http://schema.org/SiteNavigationElement" onClick={onToggleMaster}>All</div>
          {CHECKBOXES_LIST.map(function(item) {
            return (
              <div
                key={item.overlayClassName}
                className={checkboxClass(overlayChecked[item.overlayClassName])}
                data-overlay={item.overlayClassName}
                itemScope
                itemType="http://schema.org/SiteNavigationElement"
                onClick={function() {
                  onToggle(item.overlayClassName);
                }}
              >{item.name}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
