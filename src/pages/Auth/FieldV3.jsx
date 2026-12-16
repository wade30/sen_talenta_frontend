import { forwardRef, useId } from 'react';

/**
 * Champ de formulaire V3 pour react-hook-form : label mono, `.st-field`,
 * aide et message d'erreur liés par aria-describedby.
 */
const FieldV3 = forwardRef(function FieldV3(
    { label, aide, erreur, className = '', as: Tag = 'input', children, ...props },
    ref
) {
    const id = useId();
    const describedBy =
        [aide && `${id}-aide`, erreur && `${id}-err`].filter(Boolean).join(' ') || undefined;

    return (
        <div className={className}>
            <label
                htmlFor={id}
                className="mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--st-muted)]"
            >
                {label}
            </label>

            <Tag
                id={id}
                ref={ref}
                aria-invalid={erreur ? true : undefined}
                aria-describedby={describedBy}
                className={`st-field${erreur ? ' border-[var(--st-terra)]' : ''}${
                    Tag === 'select' ? ' cursor-pointer' : ''
                }`}
                {...props}
            >
                {children}
            </Tag>

            {aide && (
                <p id={`${id}-aide`} className="mt-1.5 text-[11.5px] text-[var(--st-muted)]">
                    {aide}
                </p>
            )}

            {erreur && (
                <p
                    id={`${id}-err`}
                    role="alert"
                    className="mt-1.5 text-[11.5px] font-medium text-[var(--st-terra)]"
                >
                    {erreur}
                </p>
            )}
        </div>
    );
});

export default FieldV3;
