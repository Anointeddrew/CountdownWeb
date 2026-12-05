import React from 'react';
import { config } from '../config.js';

function Store({ href, name }) {
  if (!href) {
    return (
      <span className="store store-soon" aria-disabled="true">
        {name}
        <small>Coming soon</small>
      </span>
    );
  }
  return (
    <a className="store" href={href} rel="noopener">
      {name}
      <small>Download free</small>
    </a>
  );
}

export default function StoreButtons() {
  return (
    <div className="stores">
      <Store href={config.playStoreUrl} name="Google Play" />
      <Store href={config.appStoreUrl} name="App Store" />
    </div>
  );
}
