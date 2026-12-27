import { Fragment } from 'react';

// Renders text with every "&" set in the ornate brand ampersand.
export default function Amp({ children }) {
  const parts = children.split('&');
  return parts.map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <span className="amp">&amp;</span>}
      {part}
    </Fragment>
  ));
}
