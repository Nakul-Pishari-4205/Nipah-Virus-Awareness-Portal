import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootEl = document.getElementById('root');

function showBootFallback(message: string) {
  if (!rootEl || rootEl.childElementCount > 0) return;
  rootEl.innerHTML = '';
  const box = document.createElement('div');
  box.style.cssText =
    'min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#050914;color:#f8fafc;font-family:system-ui,sans-serif;';
  const card = document.createElement('div');
  card.style.cssText =
    'max-width:460px;padding:24px;border-radius:16px;border:1px solid rgba(244,63,94,0.45);background:#1e050d;text-align:center;';
  const title = document.createElement('h1');
  title.textContent = 'Nipah Virus Awareness Portal';
  title.style.cssText = 'font-size:18px;font-weight:700;margin:0 0 8px;';
  const desc = document.createElement('p');
  desc.textContent = message;
  desc.style.cssText = 'font-size:13px;color:#cbd5e1;margin:0;';
  card.appendChild(title);
  card.appendChild(desc);
  box.appendChild(card);
  rootEl.appendChild(box);
}

window.addEventListener('error', (event) => {
  if (event?.message) {
    showBootFallback(`Unable to display page: ${event.message}`);
  }
});

if (rootEl) {
  try {
    createRoot(rootEl).render(<App />);
  } catch (err) {
    showBootFallback(
      err instanceof Error ? err.message : 'Unable to start the portal.'
    );
  }
}
