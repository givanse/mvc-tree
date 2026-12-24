import { useState } from 'react';

export default function Navbar({ page = 'index' }) {
  const [open, setOpen] = useState(false);
  const base = import.meta.env.BASE_URL;

  function toggle() {
    setOpen(!open);
  }

  return (
    <nav className="navbar navbar-default" itemScope itemType="http://schema.org/SiteNavigationElement">
      <div className="container-fluid">
        <div className="navbar-header">
          <button type="button" className={open ? 'navbar-toggle' : 'navbar-toggle collapsed'} data-target="#mvc-navbar-collapse" aria-expanded={open ? 'true' : 'false'} onClick={toggle}>
            <span className="sr-only">Toggle navigation</span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
          </button>
          <a href={base} className="navbar-brand">MVC Family Tree</a>
        </div>
        <div className={open ? 'collapse navbar-collapse in' : 'collapse navbar-collapse'} id="mvc-navbar-collapse">
          <ul className="nav navbar-nav">
            <li className={page === 'about' ? 'active' : ''}>
              <a href={`${base}about/`} className="navbar-brand">About</a>
            </li>
          </ul>
          <ul className="nav navbar-nav navbar-right">
            <li>
              <a>
                <iframe title="GitHub stars" src="https://ghbtns.com/github-btn.html?user=givanse&repo=mvc-tree&type=star&count=true&size=large" frameBorder="0" scrolling="0" width="160px" height="30px"></iframe>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
