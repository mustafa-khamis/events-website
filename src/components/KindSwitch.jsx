import './KindSwitch.css';

const KINDS = [
  ['wedding', 'Wedding'],
  ['event', 'Event'],
];

// Wedding / Event segmented control, shared by the schedule and the enquiry form.
export default function KindSwitch({ name, legend, value, onChange }) {
  return (
    <fieldset className="kind-switch" data-value={value}>
      <legend className="sr-only">{legend}</legend>
      {KINDS.map(([kind, label]) => (
        <label key={kind}>
          <input type="radio" name={name} value={kind} checked={value === kind} onChange={() => onChange(kind)} />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  );
}
