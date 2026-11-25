import { useState } from 'react';
import { RenderChild } from './RenderChild';

export function RenderDemo() {
  const [clicks, setClicks] = useState(0);
  const [name, setName] = useState('Ada');

  return (
    <>
      <div className="row">
        <button type="button" onClick={() => setClicks((n) => n + 1)}>
          Parent clicks: {clicks}
        </button>
        <button type="button" onClick={() => setName((n) => (n === 'Ada' ? 'Grace' : 'Ada'))}>
          Rename child
        </button>
      </div>
      {/* Re-renders whenever RenderDemo does — wrap it in memo() to skip that */}
      <RenderChild name={name} />
    </>
  );
}
