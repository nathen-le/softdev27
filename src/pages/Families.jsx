import { Link } from 'react-router-dom';
import Character from '../components/Character.jsx';
import { PrintSheet, TakeHomeCard, useSiteQR } from './Try.jsx';

const faqs = [
  ['Is it really free?', 'Yes. There are no ads, no purchases and no subscriptions. An account is optional and only used to save progress across devices and add friends.'],
  ['Is it safe for kids?', 'There is no open chat. Friends can only send preset encouragement messages (“Nice build!”). Profiles show a username and cartoon avatar, never an email, and kids are reminded not to share personal details.'],
  ['What age is it for?', 'It’s designed for ages 12–18, but curious 10 and 11 year olds do well with an adult nearby. No math beyond multiplication and division is needed until Ohm’s law, which is explained step by step.'],
  ['How long does a lesson take?', 'About 10–15 minutes: a short reading, a vocabulary match, an interactive experiment and a 5-question quiz. The Practice Hub takes about 3 minutes a day.'],
  ['Do we need any equipment?', 'No. Everything is virtual, so nothing can break, short out or overheat. When your child is ready for real parts, the Careers page suggests safe, low-voltage starter projects.'],
  ['Can it work offline?', 'Yes. Once you’ve opened it, you can install it like an app (“Add to Home Screen”), and pages you’ve visited keep working without internet.'],
];

const weekend = [
  ['Friday', 'Do Lesson 1.1 together (10 min). Ask: what in our house is a conductor? An insulator?'],
  ['Saturday', 'Build a circuit in the Experiment bench, then find series and parallel circuits around the house (holiday lights, outlets).'],
  ['Sunday', 'Open the Computer parts bench, then look inside an old computer or gadget together, with it unplugged.'],
];

export default function Families() {
  const { qr, url } = useSiteQR('/');
  return (
    <div className="page container families">
      <header className="page-head fam-head">
        <div>
          <p className="kicker mono">FOR PARENTS & FAMILIES</p>
          <h1 className="display-1">Curious kid? Start here together.</h1>
          <p className="lead">CircuitCraft teaches how electricity, circuits and computers work through safe, hands-on virtual experiments. It’s free and needs no kit. Here’s everything a parent needs to know.</p>
          <div className="q-actions">
            <Link to="/lesson/1.1" className="btn btn-ink btn-lg">Start the first lesson →</Link>
            <Link to="/careers" className="btn btn-outline btn-lg">Where it can lead</Link>
          </div>
        </div>
        <Character id="rammy" size={150} />
      </header>

      <section className="section fam-grid">
        <div className="panel">
          <h3>A weekend starter plan</h3>
          <ol className="weekend">
            {weekend.map(([d, t]) => (
              <li key={d}><strong>{d}</strong><span>{t}</span></li>
            ))}
          </ol>
        </div>
        <div className="panel">
          <h3>Questions to ask your child</h3>
          <ul className="asks">
            <li>“What would happen if you made the resistor smaller?”</li>
            <li>“Why did one bulb going out turn off the others?”</li>
            <li>“Can you count to 10 in binary?”</li>
            <li>“Which job on the Careers page sounds most fun?”</li>
          </ul>
          <p className="small muted">Asking them to explain is one of the best ways to help them learn.</p>
        </div>
      </section>

      <section className="section">
        <h2 className="display-2">Common questions</h2>
        <div className="faq">
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="display-3">Print this card for the fridge</h2>
        <TakeHomeCard qr={qr} url={url} />
        <button className="btn btn-outline" style={{ marginTop: 14 }} onClick={() => window.print()}>🖨 Print cards</button>
      </section>
      <PrintSheet qr={qr} url={url} />
    </div>
  );
}
