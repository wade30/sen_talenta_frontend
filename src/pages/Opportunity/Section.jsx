/** Titre de section numéroté d'une fiche opportunité : 01, 02… */
export default function SectionNumero({ numero, id, titre, children, className = '' }) {
 return (
 <section id={id} aria-labelledby={id ? `${id}-titre` : undefined} className={className}>
 <div className="border-t border-[var(--st-line)] pt-7">
 <p className="st-kicker flex items-center gap-2.5 text-[var(--st-terra)]">
 <span aria-hidden="true" className="size-1.5 rotate-45 bg-[var(--st-terra)]" />
 {numero}
 </p>
 <h2
 id={id ? `${id}-titre` : undefined}
 className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[var(--st-ink)]"
 >
 {titre}
 </h2>
 </div>
 {children}
 </section>
 );
}
