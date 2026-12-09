import { forwardRef, useId } from 'react';
import { cn } from '../../lib/cn.js';

/** Champ de formulaire accessible, compatible React Hook Form (`{...register('x')}`). */
const Field = forwardRef(function Field({ label, aide, erreur, as: Tag = 'input', className, children, ...props }, ref) {
    const id = useId();
    const describedBy = [aide && `${id}-aide`, erreur && `${id}-err`].filter(Boolean).join(' ') || undefined;
    return (
        <div className={className}>
            <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-100">{label}</label>
            <Tag
                id={id} ref={ref} aria-invalid={Boolean(erreur) || undefined} aria-describedby={describedBy}
                className={cn(
                    'block w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 dark:bg-slate-900 dark:text-white',
                    erreur ? 'border-rose-500' : 'border-slate-300 dark:border-slate-600'
                )}
                {...props}
            >{children}</Tag>
            {aide && !erreur && <p id={`${id}-aide`} className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{aide}</p>}
            {erreur && <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm font-medium text-rose-700 dark:text-rose-300">{erreur}</p>}
        </div>
    );
});
export default Field;
