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

const colors = ['#e8590c', '#2f9e44', '#1971c2', '#9c36b5'];

export function AccentDemo() {
  const [color, setColor] = useState(colors[0]!);
  return (
    // React 19: <Context value> replaces <Context.Provider value>
    <AccentContext value={color}>
      <div className="row">
        {colors.map((c) => (
          <button key={c} type="button" style={{ color: c }} onClick={() => setColor(c)}>
            ●
          </button>
        ))}
      </div>
      <ContactPanel />
    </AccentContext>
  );
}
