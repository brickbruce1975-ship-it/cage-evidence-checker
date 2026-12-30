import { useState } from 'react';
import { useAi, Panel, Field, Pill, PI } from './kit';
import { aiGenerate } from './sdk';
import { inspect, SAMPLE, BROKEN } from './checker.js';

export default function App() {
  const [bundle, setBundle] = useState(SAMPLE);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const ai = useAi();
  const result = inspect(bundle);

  async function generateDemo() {
    setBusy(true); setMessage('');
    try {
      const out = await aiGenerate(
        'Return only JSON with evidence array of {id,text} and claims array of {text,evidenceIds}. Use only this fictional non-medical fact: a blue square is on a white card. Use evidence ID demo-1. No personal or patient data.',
        undefined, 240);
      setBundle(out); setMessage('Synthetic offline output received; inspect structure below.');
    } catch {
      setBundle(SAMPLE); setMessage('Offline model unavailable. Loaded the built-in synthetic example instead.');
    } finally { setBusy(false); }
  }
  return (
    <>
      <Panel icon={PI.check} title="CAGE Evidence Checker" sub="Research-only · synthetic examples">
        <p>Check JSON structure and link integrity. A pass does not establish factual or medical accuracy. Do not paste real patient information.</p>
        <button type="button" className="rp-btn" onClick={() => { setBundle(SAMPLE); setMessage(''); }} disabled={busy}>Load valid example</button>
        <button type="button" className="rp-btn" onClick={() => { setBundle(BROKEN); setMessage(''); }} disabled={busy}>Load broken example</button>
        <button type="button" className="rp-btn solid" onClick={generateDemo} disabled={busy || !ai?.ok}>{busy ? 'Generating…' : 'Generate synthetic offline example'}</button>
        {!ai?.ok && <p>Offline model unavailable; built-in examples still work.</p>}
        {message && <p role="status">{message}</p>}
      </Panel>
      <Panel icon={PI.list} title="Evidence bundle">
        <Field label="Synthetic JSON">
          <textarea rows={12} maxLength={20000} value={bundle} disabled={busy} onChange={e => setBundle(e.target.value)} />
        </Field>
        <Pill tone={result.ok ? 'g' : 'r'}>{result.ok ? 'Structure passes' : 'Structure fails'}</Pill>
        {result.ok ? <p>All declared references resolve. No truth or clinical validation performed.</p> :
          <ul aria-label="Validation errors">{result.errors.map((e: string, i: number) => <li key={i}>{e}</li>)}</ul>}
      </Panel>
    </>
  );
}
