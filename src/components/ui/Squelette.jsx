export default function Squelette({ className = 'h-40' }) {
    return <div className={`animate-pulse rounded-2xl bg-slate-200/80 dark:bg-slate-800 ${className}`} aria-hidden="true" />;
}
