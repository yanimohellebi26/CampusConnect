import '@fontsource-variable/archivo/standard.css';
import '@fontsource-variable/playwrite-fr-moderne';
import '@fontsource-variable/schibsted-grotesk';
import './styles/base.css';
import './styles/posters.css';
import './styles/pages.css';
import './styles/site.css';
import { createRoot } from 'react-dom/client';
import { App } from './App';

createRoot(document.getElementById('root')!).render(<App />);
