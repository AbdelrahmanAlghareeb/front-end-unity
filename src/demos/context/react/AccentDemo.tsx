import { createContext, use, useState } from 'react';

/** The context and its default (used when there is no provider). */
const AccentContext = createContext('gray');

function AccentBadge() {
  // No prop: read the nearest provider's value. use() works like useContext().
  const color = use(AccentContext);
  return (
    <span style={{ background: color, padding: '.2rem .6rem', borderRadius: 999, color: '#fff' }}>
      Ada Lovelace
    </span>
  );
}

// The middle component knows nothing about the accent
function ContactPanel() {
  return (
    <p>
      Contact: <AccentBadge />
    </p>
  );
}

const colors = [
  { name: 'Orange', value: '#c2410c' },
  { name: 'Green', value: '#237032' },
  { name: 'Blue', value: '#1971c2' },
  { name: 'Purple', value: '#862e9c' },
];

export function AccentDemo() {
  const [color, setColor] = useState(colors[0]!.value);
  return (
    // React 19: <Context value> replaces <Context.Provider value>
    <AccentContext value={color}>
      <div className="row">
        {colors.map((c) => (
          <button
            key={c.value}
            type="button"
            className="swatch"
            style={{ background: c.value }}
            aria-label={c.name}
            aria-pressed={color === c.value}
            onClick={() => setColor(c.value)}
          />
        ))}
      </div>
      <ContactPanel />
    </AccentContext>
  );
}
