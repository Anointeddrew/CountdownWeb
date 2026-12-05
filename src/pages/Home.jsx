import React from 'react';
import Layout from '../components/Layout.jsx';
import LiveCountdown from '../components/LiveCountdown.jsx';
import StoreButtons from '../components/StoreButtons.jsx';
import { config } from '../config.js';

const events = [
  { emoji: '✈️', title: 'Lisbon trip', when: 'Fri, Mar 12 · 6:40 AM', color: 'blue', big: '96', unit: 'days' },
  { emoji: '🎂', title: 'Amara’s birthday', when: 'Sat, Feb 6 · 12:00 PM', color: 'coral', big: '41', unit: 'days' },
  { emoji: '🎓', title: 'Graduation', when: 'Thu, Jun 24 · 10:00 AM', color: 'mint', big: '201', unit: 'days' },
];

const steps = [
  { title: 'Add an event', text: 'Give it a name, pick the date and time, then choose an icon and color.' },
  { title: 'Watch it tick', text: 'Days, hours, minutes and seconds update live on every card.' },
  { title: 'Come back anytime', text: 'Your list is saved on your phone. Tap a card to edit it, long-press to delete it.' },
];

export default function Home() {
  return (
    <Layout root="./">
      <section className="hero">
        <div className="hero-copy">
          <h1>Count down to the days that matter.</h1>
          <p className="lead">
            {config.appName} keeps every birthday, trip and deadline in one list, with the
            time left ticking live. No account, no ads, nothing leaves your phone.
          </p>
          <StoreButtons />
        </div>
        <LiveCountdown />
      </section>

      <section className="band" aria-labelledby="events-h">
        <div className="band-head">
          <h2 id="events-h">One list for everything you’re waiting for</h2>
          <p>Upcoming events sort to the top. Past ones stay below so you can see how long ago they happened.</p>
        </div>
        <ul className="events">
          {events.map((e) => (
            <li className={`event ${e.color}`} key={e.title}>
              <span className="event-emoji" aria-hidden="true">{e.emoji}</span>
              <span className="event-text">
                <strong>{e.title}</strong>
                <span>{e.when}</span>
              </span>
              <span className="event-num">
                {e.big}
                <small>{e.unit}</small>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="how" aria-labelledby="how-h">
        <h2 id="how-h">How it works</h2>
        <ol>
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="private" aria-labelledby="private-h">
        <h2 id="private-h">Private by design</h2>
        <p>
          The app has no login and makes no network requests. Your events are stored only on your
          device, and uninstalling the app removes them. <a href="./privacy/">Read the privacy policy</a>.
        </p>
      </section>

      <section className="cta" aria-labelledby="cta-h">
        <h2 id="cta-h">Start your first countdown</h2>
        <StoreButtons />
      </section>
    </Layout>
  );
}
