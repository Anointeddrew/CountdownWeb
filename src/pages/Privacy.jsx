import React from 'react';
import Layout from '../components/Layout.jsx';
import { config } from '../config.js';

export default function Privacy() {
  return (
    <Layout root="../">
      <article className="doc">
        <h1>Privacy Policy</h1>
        <p className="meta">{config.appName} app · Effective {config.privacyEffectiveDate}</p>

        <h2>Summary</h2>
        <p>
          {config.appName} does not collect, transmit, or share any personal information. The app has
          no accounts or login, and everything you create stays on your device. This policy applies to
          the {config.appName} mobile app for Android and iOS (“the app”).
        </p>

        <h2>Information we collect</h2>
        <p>
          We collect no personal information. The only data in the app is what you type in yourself:
          countdown titles, dates and times, and the icon and color you pick for each one. We never
          receive this data, and it is not tied to your identity because the app has no accounts.
        </p>

        <h2>How your data is stored</h2>
        <p>
          Your countdowns are saved in the app’s local storage on your device. They are not uploaded
          to any server.
        </p>
        <ul>
          <li>The app contains no analytics, advertising, or crash-reporting tools.</li>
          <li>The app makes no network requests of its own and works fully offline.</li>
          <li>
            Your device’s operating system may include app data in its own backups (for example Google
            or iCloud backup), depending on your device settings. We do not control or access those
            backups.
          </li>
        </ul>

        <h2>Permissions</h2>
        <p>
          The app does not ask for access to your location, camera, microphone, contacts, photos,
          files, or notifications. It uses your device’s vibration for haptic feedback when you save
          or delete a countdown. Android lists this as a standard permission that grants no access to
          personal data.
        </p>

        <h2>Third parties</h2>
        <p>
          The app shares no data with third parties. It is built with open-source frameworks (React
          Native and Expo), which run entirely on your device and send nothing to us or to anyone
          else. If you download the app from Google Play or the Apple App Store, those stores collect
          their own information under their own privacy policies.
        </p>

        <h2>Children’s privacy</h2>
        <p>
          The app collects no personal information from anyone, including children under 13. It
          contains no ads, no social features, and no in-app purchases.
        </p>

        <h2>Your choices</h2>
        <p>You control all of your data in the app.</p>
        <ul>
          <li>Edit or delete any countdown from inside the app: tap a card to edit it, or long-press it to delete it.</li>
          <li>Uninstall the app, or clear its storage in your device settings, to remove every countdown permanently.</li>
          <li>Because we hold no copy of your data, we cannot retrieve or restore it for you.</li>
        </ul>

        <h2>Changes to this policy</h2>
        <p>
          If the app’s data practices change, we will update this page and the effective date at the
          top. Changes apply from the date they are posted.
        </p>

        <h2>Contact us</h2>
        <p>
          For questions about this policy, contact {config.developerName} at{' '}
          <a href={`mailto:${config.contactEmail}`}>{config.contactEmail}</a>.
        </p>
      </article>
    </Layout>
  );
}
