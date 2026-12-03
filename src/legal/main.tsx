import { createRoot } from 'react-dom/client';
import '../brand/fonts.ts';
import '../site/site.css';
import './legal.css';
import { Legal } from './Legal.tsx';
import type { Doc } from './content.ts';
import { startMonitoring } from '../monitor.ts';

const doc = (document.body.dataset.page ?? 'privacy') as Doc;
createRoot(document.getElementById('root')!).render(<Legal doc={doc} />);
startMonitoring(doc);
