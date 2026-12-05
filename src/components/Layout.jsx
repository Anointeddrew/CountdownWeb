import React from 'react';
import { config } from '../config.js';

// `root` is the relative path back to the site root ("./" on the home page,
// "../" on the privacy page) so links work on any host or sub-folder.
export default function Layout({ root, children }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href={root}>
          <span className="brand-mark" aria-hidden="true" />
          {config.appName}
        </a>
        <nav aria-label="Main">
          <a href={`${root}privacy/`}>Privacy</a>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} {config.developerName}</p>
        <p>
          <a href={`${root}privacy/`}>Privacy policy</a>
          <span className="sep" aria-hidden="true" />
          <a href={`mailto:${config.contactEmail}`}>Contact</a>
        </p>
      </footer>
    </>
  );
}
