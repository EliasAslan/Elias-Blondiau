import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export default function SiteNotes() {
  const { lang } = useLanguage();
  const de = lang === 'de';

  const items = de
    ? [
        {
          title: 'Tastaturkürzel',
          body: 'Tippe das Wort „sustain“, während du dich auf einer Seite befindest. Dadurch öffnet sich die versteckte Umweg-Seite. Beim Schreiben in Eingabefeldern wird die Tastenkombination ignoriert.',
        },
        {
          title: 'Skill-Karten',
          body: 'Öffne auf der Startseite alle drei Karten im Bereich „Kenntnisse und Tools“. Danach erscheint eine zusätzliche Notiz.',
        },
        {
          title: 'Fusszeile',
          body: 'Das kleine Symbol in der Fusszeile wechselt zwischen mehreren kurzen Hinweisen.',
        },
        {
          title: 'Browser-Konsole',
          body: 'In den Entwicklerwerkzeugen des Browsers erscheint beim Laden der Website eine kurze Begrüssung.',
        },
        {
          title: 'Fehlerseite',
          body: 'Eine nicht vorhandene Adresse zeigt eine eigene 404-Seite. Dort gibt es zusätzlich eine einfache Seitensuche.',
        },
      ]
    : [
        {
          title: 'Keyboard sequence',
          body: 'Type the word “sustain” while viewing a page to open the hidden detour. The sequence is ignored while typing in form fields.',
        },
        {
          title: 'Skill cards',
          body: 'On the homepage, open all three cards in the Skills and tools section. An additional note appears after the third card.',
        },
        {
          title: 'Footer',
          body: 'The small symbol in the footer cycles through a few short notes.',
        },
        {
          title: 'Browser console',
          body: 'A short greeting appears in the browser developer tools when the site loads.',
        },
        {
          title: 'Not-found page',
          body: 'An unknown address opens a custom 404 page. It also includes a simple page finder.',
        },
      ];

  return (
    <section aria-labelledby="notes-title">
      <div className="wrap narrow">
        <div className="page-head">
          <p className="status">{de ? 'Versteckter Bereich' : 'Hidden section'}</p>
          <h1 id="notes-title">{de ? 'Website-Notizen' : 'Site notes'}</h1>
          <p className="lead">
            {de
              ? 'Eine kurze Übersicht über die kleinen Interaktionen und versteckten Details dieser Website.'
              : 'A short guide to the small interactions and hidden details on this website.'}
          </p>
        </div>
        <div className="detail-grid site-notes-grid">
          {items.map((item, index) => (
            <article className="card" key={item.title}>
              <p className="status">{String(index + 1).padStart(2, '0')}</p>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
        <p className="hero-links">
          <Link className="btn primary" to="/">
            {de ? 'Zur Startseite' : 'Back to homepage'}
          </Link>
          <Link className="btn" to="/projects">
            {de ? 'Projekte ansehen' : 'View projects'}
          </Link>
        </p>
      </div>
    </section>
  );
}
