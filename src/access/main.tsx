import { createRoot } from 'react-dom/client';
import '../brand/fonts.ts';
import '../brand/ebru.css';
import '../site/site.css';
import './access.css';
import { Access } from './Access.tsx';
import { startMonitoring } from '../monitor.ts';

createRoot(document.getElementById('root')!).render(<Access />);

startMonitoring('access');
