import { cn } from '../../lib/cn.js';
const TONS = {
    neutre: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
    atlantique: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200',
    soleil: 'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200',
    bissap: 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-200',
    succes: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
    alerte: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200',
};
export default function Badge({ ton = 'neutre', className, children }) {
    return <span className={cn('inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-semibold', TONS[ton], className)}>{children}</span>;
}
