import { BEFORE, RUN_OF_DAY } from '../data/content';
import Amp from './Amp';
import KindSwitch from './KindSwitch';
import './HowItWorks.css';

export default function HowItWorks({ kind, onKind }) {
  return (
    <div id="how">
      <section className="before" aria-labelledby="before-title">
        <h2 id="before-title">Before the day</h2>
        <ol>
          {BEFORE.map((step, index) => (
            <li key={step.title}>
              <h3>
                {index > 0 && <span className="amp" aria-hidden="true">&amp;</span>}
                {step.title}
              </h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="onday" aria-labelledby="onday-title">
        <div className="onday-intro">
          <h2 id="onday-title">On the day</h2>
          <p>
            Every booking comes with a run sheet like this one. Our team follows it to the minute, so
            nobody has to ask you what happens next.
          </p>
          <KindSwitch name="day-kind" legend="Show a sample schedule for" value={kind} onChange={onKind} />
          <p className="onday-note">
            Sample schedule for {kind === 'wedding' ? 'a wedding' : 'a conference with an awards dinner'}.
          </p>
        </div>

        <ol className="run" key={kind}>
          {RUN_OF_DAY[kind].map((item) => (
            <li key={item.time}>
              <time dateTime={item.time}>{item.time}</time>
              <div>
                <h3><Amp>{item.title}</Amp></h3>
                <p>{item.text}</p>
              </div>
              <span className="run-team">{item.team}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
