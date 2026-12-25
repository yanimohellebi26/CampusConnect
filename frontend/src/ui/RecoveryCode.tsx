import { useState } from 'react';

/** Le code de secours, à recopier ou à copier. */
export function RecoveryCode({ code }: { code: string }) {
  const [status, setStatus] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setStatus('Code copié.');
    } catch {
      setStatus('La copie n’a pas marché. Sélectionnez le code.');
    }
  };
  return (
    <div className="recovery">
      <p className="recovery__code">{code}</p>
      <button type="button" className="textbutton" onClick={() => void copy()}>
        Copier le code
      </button>
      <span className="quiet" role="status">
        {status}
      </span>
    </div>
  );
}
