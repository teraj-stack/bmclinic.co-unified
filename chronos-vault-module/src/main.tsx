import { auth } from './lib/firebase';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { installCloudFetch, setStorageScope } from './lib/cloudFetch';

installCloudFetch();
const banner = document.createElement('div');
banner.style.cssText = 'position:relative;z-index:9999;padding:12px 20px;background:#141416;color:#e8c998;border-bottom:1px solid #826c40;font:14px system-ui';
banner.setAttribute('role', 'status');
document.body.prepend(banner);
const message = document.createElement('span');
banner.append(message);
const sandbox = document.createElement('a');
sandbox.href = '/chronos-sandbox';
sandbox.textContent = ' Otwórz piaskownicę testową →';
sandbox.style.textDecoration = 'underline';
banner.append(sandbox);
window.addEventListener('chronos:cloud-error', ((event: CustomEvent<string>) => {
  message.textContent = event.detail + ' ';
}) as EventListener);
async function boot() {
  try {
    const response = await fetch('/api/chronos/status');
    const data = await response.json();
    if (response.ok) {
      setStorageScope(data.storageScope);
      message.textContent = `${data.notice} Zapis: PostgreSQL. Drive: niepołączony. AI: ${data.integrations.ai ? 'skonfigurowane' : 'nieskonfigurowane'}. `;
      sandbox.hidden = !data.sandbox;
    } else {
      message.textContent = 'Tryb lokalny — brak połączenia z prywatną przestrzenią chmurową. ';
    }
  } catch {
    message.textContent = 'Backend niedostępny — dane pozostają wyłącznie lokalnie. ';
  }
  const initialUser = auth.currentUser?.uid || null;
  auth.onAuthStateChanged(user => { if ((user?.uid || null) !== initialUser) window.location.reload(); });
  createRoot(document.getElementById('root')!).render(<App />);
}
void boot();
