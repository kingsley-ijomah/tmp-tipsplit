import { useState } from 'react';
import { calculateTip, calculateTotal, splitPerPerson, formatMoney } from './lib/calc.js';

const PRESETS = [10, 15, 18, 20];

export default function App() {
  const [bill, setBill] = useState('');
  const [tip, setTip] = useState(15);
  const [customTip, setCustomTip] = useState('');
  const [people, setPeople] = useState(1);

  const billAmount = parseFloat(bill) || 0;
  const tipAmount = calculateTip(billAmount, tip);
  const total = calculateTotal(billAmount, tip);
  const perPerson = splitPerPerson(total, people);

  function handleCustomTip(e) {
    setCustomTip(e.target.value);
    setTip(parseFloat(e.target.value) || 0);
  }

  return (
    <main className="app">
      <h1>TipSplit</h1>

      <label className="field">
        Bill amount
        <input
          type="number"
          min="0"
          step="0.01"
          value={bill}
          onChange={(e) => setBill(e.target.value)}
          placeholder="0.00"
        />
      </label>

      <div className="field">
        Tip
        <div className="presets">
          {PRESETS.map((p) => (
            <button
              key={p}
              className={tip === p ? 'active' : ''}
              onClick={() => setTip(p)}
            >
              {p}%
            </button>
          ))}
          <input
            type="number"
            min="0"
            value={customTip}
            onChange={handleCustomTip}
            placeholder="Custom %"
            aria-label="Custom tip percent"
          />
        </div>
      </div>

      <div className="field">
        People
        <div className="stepper">
          <button onClick={() => setPeople(people - 1)} aria-label="Fewer people">−</button>
          <span>{people}</span>
          <button onClick={() => setPeople(people + 1)} aria-label="More people">+</button>
        </div>
      </div>

      <section className="results">
        <div><span>Tip</span><strong>{formatMoney(tipAmount)}</strong></div>
        <div><span>Total</span><strong>{formatMoney(total)}</strong></div>
        <div className="highlight"><span>Each person pays</span><strong>{formatMoney(perPerson)}</strong></div>
      </section>
    </main>
  );
}
